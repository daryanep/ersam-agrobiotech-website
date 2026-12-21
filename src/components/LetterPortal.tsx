import { motion, useReducedMotion } from 'motion/react';
import { useMemo } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';

const SESSION_KEY = 'ersam-letter-portal-played';

interface LetterPortalProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  fullIntro?: boolean;
  delay?: number;
}

export function LetterPortal({
  text,
  as = 'h1',
  className = '',
  fullIntro = false,
  delay = 0,
}: LetterPortalProps) {
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();

  const shouldPlayFull = useMemo(() => {
    if (!fullIntro || prefersReduced) return false;
    try {
      const played = sessionStorage.getItem(SESSION_KEY);
      if (!played) {
        sessionStorage.setItem(SESSION_KEY, '1');
        return true;
      }
      return false;
    } catch {
      return true;
    }
  }, [fullIntro, prefersReduced]);

  const Tag = as;

  if (prefersReduced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        <Tag className={className}>{text}</Tag>
      </motion.div>
    );
  }

  const words = text.split(' ');

  // Mobile: animate per word with compositor-only transform + opacity (no blur filter, far fewer GPU layers)
  if (isMobile) {
    const wordStagger = shouldPlayFull ? 0.048 : 0.03;
    const wordDuration = shouldPlayFull ? 0.36 : 0.26;

    return (
      <Tag className={className} aria-label={text}>
        {words.map((word, wordIdx) => (
          <motion.span
            key={`${word}-${wordIdx}`}
            aria-hidden="true"
            className="inline-block whitespace-nowrap transform-gpu"
            initial={
              shouldPlayFull
                ? { opacity: 0, y: 14, scale: 0.88 }
                : { opacity: 0, y: 10 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: wordDuration,
              delay: delay + wordIdx * wordStagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {wordIdx < words.length - 1 ? '\u00A0' : null}
          </motion.span>
        ))}
      </Tag>
    );
  }

  // Desktop: per-character 3D portal without GPU-heavy blur filter animations
  const charStagger = shouldPlayFull ? 0.022 : 0.01;
  const duration = shouldPlayFull ? 0.48 : 0.3;
  let runningIndex = 0;

  return (
    <Tag
      className={className}
      aria-label={text}
      style={{ perspective: 900 }}
    >
      {words.map((word, wordIdx) => {
        const chars = Array.from(word);
        return (
          <span
            key={`${word}-${wordIdx}`}
            aria-hidden="true"
            className="inline-block whitespace-nowrap"
          >
            {chars.map((char, charIdx) => {
              const currentIdx = runningIndex++;
              return (
                <motion.span
                  key={`${wordIdx}-${charIdx}-${char}`}
                  className="inline-block origin-center transform-gpu"
                  initial={
                    shouldPlayFull
                      ? {
                          opacity: 0,
                          scale: 0.32,
                          rotateX: 46,
                          rotateY: -14,
                          y: 10,
                        }
                      : {
                          opacity: 0,
                          scale: 0.86,
                          y: 7,
                        }
                  }
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotateX: 0,
                    rotateY: 0,
                    y: 0,
                  }}
                  transition={{
                    duration,
                    delay: delay + currentIdx * charStagger,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {char}
                </motion.span>
              );
            })}
            {wordIdx < words.length - 1 ? (
              <span className="inline-block">&nbsp;</span>
            ) : null}
          </span>
        );
      })}
    </Tag>
  );
}
