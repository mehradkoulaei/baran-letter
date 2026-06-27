import { motion } from 'motion/react';

import baranOne from '@/assets/baran-photos/baran-01.jpg';
import baranTwo from '@/assets/baran-photos/baran-02.jpg';
import baranThree from '@/assets/baran-photos/baran-03.jpg';
import baranFour from '@/assets/baran-photos/baran-04.jpg';
import baranFive from '@/assets/baran-photos/baran-05.jpg';
import baranSix from '@/assets/baran-photos/baran-06.jpg';
import baranSeven from '@/assets/baran-photos/baran-07.jpg';
import baranEight from '@/assets/baran-photos/baran-08.jpg';

export const baranPhotos = [
  { src: baranOne, alt: 'باران با دسته گل رز قرمز', position: '50% 48%' },
  { src: baranTwo, alt: 'باران کنار آینه با گل های رز', position: '50% 36%' },
  { src: baranThree, alt: 'قاب زیبای دسته گل رز قرمز', position: '50% 50%' },
  { src: baranFour, alt: 'باران در قاب غروب', position: '50% 34%' },
  { src: baranFive, alt: 'باران کنار دریا با لباس قرمز', position: '56% 36%' },
  { src: baranSix, alt: 'باران در قاب آینه', position: '50% 28%' },
  { src: baranSeven, alt: 'پرتره زیبای باران با عینک', position: '50% 28%' },
  { src: baranEight, alt: 'باران کنار استخر', position: '52% 30%' },
];

export function BaranPhotoMarquee() {
  return (
    <section className="relative z-10 py-16 px-0 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <div className="px-4 text-center mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl text-gray-800"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            قشنگ‌ترین قاب‌های من از تو ❤️
          </motion.h2>
        </div>

        <div className="baran-marquee-shell relative overflow-hidden" dir="ltr">
          <div className="baran-marquee-track flex w-max">
            {[0, 1].map((groupIndex) => (
              <div key={groupIndex} className="baran-marquee-group flex shrink-0 gap-4 px-4 py-4 sm:gap-5">
                {baranPhotos.map((photo, index) => (
                  <motion.figure
                    key={`${groupIndex}-${photo.src}-${index}`}
                    whileTap={{ scale: 0.97 }}
                    className="baran-photo-card shrink-0 overflow-hidden rounded-3xl border border-white/65 bg-white/40 p-2 shadow-xl backdrop-blur-md"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="h-full w-full rounded-2xl object-cover"
                      style={{ objectPosition: photo.position }}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </motion.figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
