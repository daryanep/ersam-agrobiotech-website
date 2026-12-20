import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
} from 'motion/react';
import {
  useCallback,
  useEffect,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface CarouselDepthProps<T extends { id: string }> {
  items: T[];
  renderItem: (item: T, isActive: boolean, index: number) => ReactNode;
  ariaLabel: string;
  initialIndex?: number;
  className?: string;
}

export function CarouselDepth<T extends { id: string }>({
  items,
  renderItem,
  ariaLabel,
  initialIndex = 0,
  className = '',
}: CarouselDepthProps<T>) {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const safeInitial = Math.min(Math.max(0, initialIndex), Math.max(0, items.length - 1));
  const [activeIndex, setActiveIndex] = useState(safeInitial);
  const dragOffset = useMotionValue(0);

  // Reset activeIndex if filtered list shrinks
  useEffect(() => {
    if (activeIndex >= items.length) {
      setActiveIndex(Math.max(0, items.length - 1));
    }
  }, [activeIndex, items.length]);

  const goTo = useCallback(
    (index: number) => {
      if (items.length === 0) return;
      const clamped = Math.max(0, Math.min(items.length - 1, index));
      setActiveIndex(clamped);
    },
    [items.length]
  );

  const handlePrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const handleNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  const handleDrag = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const atStart = activeIndex === 0 && info.offset.x > 0;
      const atEnd = activeIndex === items.length - 1 && info.offset.x < 0;
      // Rubber-band edge resistance
      const resistance = atStart || atEnd ? 0.28 : 0.72;
      dragOffset.set(info.offset.x * resistance);
    },
    [activeIndex, dragOffset, items.length]
  );

  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const threshold = 56;
      const velocityThreshold = 320;
      if (
        (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) &&
        activeIndex < items.length - 1
      ) {
        setActiveIndex((prev) => Math.min(items.length - 1, prev + 1));
      } else if (
        (info.offset.x > threshold || info.velocity.x > velocityThreshold) &&
        activeIndex > 0
      ) {
        setActiveIndex((prev) => Math.max(0, prev - 1));
      }

      animate(dragOffset, 0, {
        type: 'spring',
        stiffness: 380,
        damping: 26,
        mass: 0.75,
      });
    },
    [activeIndex, dragOffset, items.length]
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  if (items.length === 0) return null;

  return (
    <div
      className={`relative select-none ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* 3D stage */}
      <div
        className="relative mx-auto flex min-h-[450px] w-full items-center justify-center overflow-hidden px-4 py-6 sm:min-h-[470px]"
        style={{ perspective: 1350 }}
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.42}
          dragTransition={{ bounceStiffness: 360, bounceDamping: 24 }}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          style={{ x: dragOffset }}
          className="relative flex h-[430px] w-full cursor-grab items-center justify-center active:cursor-grabbing sm:h-[450px]"
        >
          {items.map((item, idx) => {
            const offset = idx - activeIndex;
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const isVisible = absOffset <= 2;

            // Coverflow transform
            const translateX =
              offset === 0
                ? 0
                : offset < 0
                ? Math.max(-2, offset) * 58 - (absOffset === 2 ? 22 : 0)
                : Math.min(2, offset) * 58 + (absOffset === 2 ? 22 : 0);

            const scale = isActive ? 1 : absOffset === 1 ? 0.84 : 0.7;
            const rotateY = prefersReduced
              ? 0
              : isActive
              ? 0
              : offset < 0
              ? 22
              : -22;
            const opacity = isActive ? 1 : absOffset === 1 ? 0.62 : 0.28;
            const blurValue = prefersReduced
              ? 0
              : isActive
              ? 0
              : absOffset === 1
              ? 1.5
              : 3.5;

            return (
              <motion.div
                key={item.id}
                aria-hidden={!isVisible}
                initial={false}
                animate={{
                  x: `${translateX}%`,
                  scale,
                  rotateY,
                  opacity: isVisible ? opacity : 0,
                  filter: `blur(${blurValue}px)`,
                }}
                transition={
                  prefersReduced
                    ? { duration: 0.2 }
                    : {
                        type: 'spring',
                        stiffness: 260,
                        damping: 28,
                        mass: 0.8,
                      }
                }
                style={{
                  zIndex: 30 - absOffset * 10,
                  transformStyle: 'preserve-3d',
                  pointerEvents: isVisible ? 'auto' : 'none',
                }}
                onClick={() => {
                  if (!isActive) goTo(idx);
                }}
                className={`absolute w-[84vw] max-w-[380px] sm:w-[360px] md:w-[390px] ${
                  isActive ? '' : 'cursor-pointer'
                }`}
              >
                {renderItem(item, isActive, idx)}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Controls */}
      <div className="mt-2 flex flex-col items-center gap-3">
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            disabled={activeIndex === 0}
            aria-label={t.common.previousSlide}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-hair bg-surface text-ink shadow-sm transition-all duration-200 hover:border-border-strong hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label={ariaLabel}>
            {items.map((item, idx) => {
              const isDotActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isDotActive}
                  aria-label={`${t.common.goToSlide} ${idx + 1}`}
                  onClick={() => goTo(idx)}
                  className="inline-flex h-11 min-w-[24px] cursor-pointer items-center justify-center px-0.5"
                >
                  <motion.span
                    animate={{
                      width: isDotActive ? 28 : 8,
                    }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className={`block h-2 rounded-full transition-colors ${
                      isDotActive
                        ? 'bg-primary'
                        : 'bg-border-strong hover:bg-ink-subtle'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={activeIndex === items.length - 1}
            aria-label={t.common.nextSlide}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-hair bg-surface text-ink shadow-sm transition-all duration-200 hover:border-border-strong hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-xs text-ink-subtle">{t.common.dragHint}</p>
      </div>
    </div>
  );
}
