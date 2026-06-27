import { motion, useReducedMotion } from 'motion/react';

import stickerOne from '@/assets/stickers/sticker-1.webp';
import stickerTwo from '@/assets/stickers/sticker-2.webp';
import stickerThree from '@/assets/stickers/sticker-3.webp';
import stickerFour from '@/assets/stickers/sticker-4.webp';
import stickerFive from '@/assets/stickers/sticker-5.webp';
import stickerSix from '@/assets/stickers/sticker-6.webp';
import stickerSeven from '@/assets/stickers/sticker-7.webp';

export const stickerImages = [
  stickerOne,
  stickerTwo,
  stickerThree,
  stickerFour,
  stickerFive,
  stickerSix,
  stickerSeven,
];

const floatingStickerItems = [
  { src: stickerImages[0], alt: 'استیکر تزئینی آبی و صورتی', x: '6%', y: '9%', size: 'clamp(44px, 13vw, 82px)', opacity: 0.58, duration: 8.8, delay: 0.2, driftX: 8, driftY: -18, rotate: 4 },
  { src: stickerImages[1], alt: 'استیکر تزئینی فانتزی', x: '70%', y: '11%', size: 'clamp(48px, 15vw, 88px)', opacity: 0.52, duration: 11.2, delay: 1.3, driftX: -10, driftY: -22, rotate: -3 },
  { src: stickerImages[2], alt: 'استیکر تزئینی قلبی', x: '14%', y: '31%', size: 'clamp(42px, 12vw, 76px)', opacity: 0.72, duration: 7.4, delay: 0.8, driftX: -7, driftY: -16, rotate: -5 },
  { src: stickerImages[3], alt: 'استیکر تزئینی کوچک', x: '78%', y: '38%', size: 'clamp(40px, 11vw, 70px)', opacity: 0.64, duration: 6.6, delay: 2.1, driftX: 6, driftY: -14, rotate: 5 },
  { src: stickerImages[4], alt: 'استیکر تزئینی صورتی', x: '4%', y: '58%', size: 'clamp(46px, 14vw, 84px)', opacity: 0.47, duration: 10.4, delay: 1.7, driftX: 12, driftY: -20, rotate: 3 },
  { src: stickerImages[5], alt: 'استیکر تزئینی نرم', x: '72%', y: '64%', size: 'clamp(44px, 13vw, 80px)', opacity: 0.6, duration: 9.6, delay: 0.4, driftX: -9, driftY: -18, rotate: -4 },
  { src: stickerImages[6], alt: 'استیکر تزئینی عاشقانه', x: '38%', y: '79%', size: 'clamp(48px, 14vw, 86px)', opacity: 0.5, duration: 12, delay: 2.6, driftX: 7, driftY: -24, rotate: 4 },
];

export function FloatingStickers() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {floatingStickerItems.map((sticker, index) => (
        <motion.img
          key={`${sticker.src}-${index}`}
          src={sticker.src}
          alt={sticker.alt}
          className="absolute select-none will-change-transform"
          style={{
            left: sticker.x,
            top: sticker.y,
            width: sticker.size,
            height: 'auto',
            opacity: sticker.opacity,
            transform: 'translate3d(0, 0, 0)',
          }}
          animate={
            reduceMotion
              ? { opacity: sticker.opacity }
              : {
                  x: [0, sticker.driftX, 0],
                  y: [0, sticker.driftY, 0],
                  rotate: [0, sticker.rotate, 0],
                }
          }
          transition={{
            duration: reduceMotion ? 0 : sticker.duration,
            delay: reduceMotion ? 0 : sticker.delay,
            repeat: reduceMotion ? 0 : Infinity,
            ease: 'easeInOut',
          }}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      ))}
    </div>
  );
}
