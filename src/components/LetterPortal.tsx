import { motion, useReducedMotion } from 'motion/react';
import { useMemo } from 'react';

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
        transition={{ duration: 0.3 }}
      >
        <Tag className={className}>{text}</Tag>
      </motion.div>
    );
  }

  const words = text.split(' ');
  const charStagger = shouldPlayFull ? 0.028 : 0.012;
  const duration = shouldPlayFull ? 0.56 : 0.34;
  let runningIndex = 0;

  return (
    <Tag
      className={`${className}`}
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
                  className="inline-block origin-center will-change-transform"
                  initial={
                    shouldPlayFull
                      ? {
                          opacity: 0,
                          scale: 0.25,
                          filter: 'blur(10px)',
                          rotateX: 52,
                          rotateY: -18,
                          y: 12,
                        }
                      : {
                          opacity: 0,
                          scale: 0.82,
                          filter: 'blur(4px)',
                          y: 8,
                        }
                  }
                  animate={{
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)',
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
