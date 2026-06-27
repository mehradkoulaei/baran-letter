import { PointerEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface PromiseCardProps {
  icon?: LucideIcon;
  emojiIcon?: string;
  title: string;
  promise?: string;
  backContent?: ReactNode;
  delay?: number;
}

export function PromiseCard({ icon: Icon, emojiIcon, title, promise, backContent, delay = 0 }: PromiseCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const pauseAutoScrollUntil = useRef(0);
  const pointerStart = useRef({ x: 0, y: 0 });
  const hasCustomBack = Boolean(backContent);

  useEffect(() => {
    if (!isFlipped || !hasCustomBack) return;

    const scrollNode = scrollRef.current;
    if (!scrollNode) return;

    let frameId = 0;

    const scrollStep = () => {
      const canScroll = scrollNode.scrollHeight > scrollNode.clientHeight;
      const isPaused = Date.now() < pauseAutoScrollUntil.current;

      if (canScroll && !isPaused) {
        const reachedBottom = scrollNode.scrollTop + scrollNode.clientHeight >= scrollNode.scrollHeight - 1;
        scrollNode.scrollTop = reachedBottom ? 0 : scrollNode.scrollTop + 0.35;
      }

      frameId = window.requestAnimationFrame(scrollStep);
    };

    frameId = window.requestAnimationFrame(scrollStep);

    return () => window.cancelAnimationFrame(frameId);
  }, [hasCustomBack, isFlipped]);

  const pauseAutoScroll = () => {
    pauseAutoScrollUntil.current = Date.now() + 2600;
  };

  const handleBackPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pauseAutoScroll();
    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
    };
  };

  const handleBackPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const movedX = Math.abs(event.clientX - pointerStart.current.x);
    const movedY = Math.abs(event.clientY - pointerStart.current.y);
    const isTap = movedX < 10 && movedY < 10;

    if (isTap) setIsFlipped(false);
  };

  const handleFrontPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
    };
  };

  const handleFrontPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const movedX = Math.abs(event.clientX - pointerStart.current.x);
    const movedY = Math.abs(event.clientY - pointerStart.current.y);
    const isTap = movedX < 10 && movedY < 10;

    if (isTap) setIsFlipped(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="perspective-1000 h-[27rem] md:h-96"
    >
      <motion.div
        className="relative w-full h-full cursor-pointer"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl p-8 flex flex-col items-center justify-center gap-5 shadow-lg border border-pink-100"
          style={{ backfaceVisibility: 'hidden', touchAction: 'pan-y' }}
          onPointerDown={handleFrontPointerDown}
          onPointerUp={handleFrontPointerUp}
        >
          <div className="bg-white p-5 rounded-full shadow-md">
            {emojiIcon ? (
              <span className="block text-5xl leading-none" aria-hidden="true">
                {emojiIcon}
              </span>
            ) : Icon ? (
              <Icon className="w-10 h-10 text-rose-400" />
            ) : null}
          </div>
          <h3 className="text-2xl text-gray-700 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            {title}
          </h3>
          <p className="text-sm text-pink-400" style={{ fontFamily: "'Caveat', cursive" }}>
            (tap to reveal)
          </p>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-rose-100 to-pink-100 rounded-3xl p-5 flex items-center justify-center shadow-lg border border-rose-200"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          onClick={(event) => {
            event.stopPropagation();
            if (!hasCustomBack) setIsFlipped(false);
          }}
        >
          {backContent ? (
            <div
              ref={scrollRef}
              className="no-scrollbar h-full w-full overflow-y-auto overscroll-contain"
              onWheel={pauseAutoScroll}
              onTouchStart={pauseAutoScroll}
              onPointerDown={handleBackPointerDown}
              onPointerUp={handleBackPointerUp}
              style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-y' }}
            >
              {backContent}
            </div>
          ) : (
            <p className="text-gray-700 text-center leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              {promise}
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
