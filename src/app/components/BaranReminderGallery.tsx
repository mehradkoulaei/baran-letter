import reminder01 from '@/assets/reminder-gallery/1405-03-31 15.01.31.jpg';
import reminder02 from '@/assets/reminder-gallery/1405-03-31 15.01.55.jpg';
import reminder03 from '@/assets/reminder-gallery/1405-03-31 15.02.04.jpg';
import reminder04 from '@/assets/reminder-gallery/1405-03-31 15.02.12.jpg';
import reminder05 from '@/assets/reminder-gallery/1405-03-31 15.02.21.jpg';
import reminder06 from '@/assets/reminder-gallery/1405-03-31 15.02.28.jpg';
import reminder07 from '@/assets/reminder-gallery/1405-03-31 15.02.40.jpg';
import reminder08 from '@/assets/reminder-gallery/1405-03-31 15.02.48.jpg';
import reminder09 from '@/assets/reminder-gallery/1405-03-31 15.02.59.jpg';
import reminder10 from '@/assets/reminder-gallery/1405-03-31 15.03.02.jpg';
import reminder11 from '@/assets/reminder-gallery/1405-03-31 15.03.06.jpg';
import reminder12 from '@/assets/reminder-gallery/1405-03-31 15.03.12.jpg';
import reminder13 from '@/assets/reminder-gallery/1405-03-31 15.03.18.jpg';
import reminder14 from '@/assets/reminder-gallery/1405-03-31 15.03.30.jpg';
import reminder15 from '@/assets/reminder-gallery/1405-03-31 15.03.41.jpg';
import reminder16 from '@/assets/reminder-gallery/1405-03-31 15.03.45.jpg';
import reminder17 from '@/assets/reminder-gallery/1405-03-31 18.32.14.jpg';
import reminder18 from '@/assets/reminder-gallery/1405-03-31 18.32.26.jpg';
import reminder19 from '@/assets/reminder-gallery/1405-03-31 18.32.33.jpg';
import reminder20 from '@/assets/reminder-gallery/1405-03-31 18.32.46.jpg';
import reminder21 from '@/assets/reminder-gallery/1405-03-31 18.32.52.jpg';

const originalReminderPhotos = [
  reminder01,
  reminder02,
  reminder03,
  reminder04,
  reminder05,
  reminder06,
  reminder07,
  reminder08,
  reminder09,
  reminder10,
  reminder11,
  reminder12,
  reminder13,
  reminder14,
  reminder15,
  reminder16,
];

const recentReminderPhotos = [
  reminder17,
  reminder18,
  reminder19,
  reminder20,
  reminder21,
];

const reminderPhotos = [...originalReminderPhotos, ...recentReminderPhotos];

export function BaranReminderGallery() {
  return (
    <div className="space-y-4 pb-2">
      {reminderPhotos.map((src, index) => (
        <article
          key={src}
          className="overflow-hidden rounded-3xl border border-white/70 bg-white/65 p-2.5 shadow-sm backdrop-blur"
        >
          <img
            src={src}
            alt={`چیزی که باران را یادم می‌اندازد ${index + 1}`}
            className="h-64 w-full rounded-2xl object-cover sm:h-72"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </article>
      ))}
    </div>
  );
}
