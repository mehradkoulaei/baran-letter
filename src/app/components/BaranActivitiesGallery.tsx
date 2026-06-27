import activity01 from '@/assets/activities-gallery/1.jpg';
import activity02 from '@/assets/activities-gallery/2.jpg';
import activity03 from '@/assets/activities-gallery/3.jpg';
import activity04 from '@/assets/activities-gallery/4.jpg';
import activity05 from '@/assets/activities-gallery/5.jpg';
import activity06 from '@/assets/activities-gallery/6.jpg';
import activity07 from '@/assets/activities-gallery/7.jpg';
import activity08 from '@/assets/activities-gallery/8.jpg';
import activity09 from '@/assets/activities-gallery/9.jpg';
import activity10 from '@/assets/activities-gallery/10.jpg';
import activity11 from '@/assets/activities-gallery/11.jpg';

const activityPhotos = [
  activity01,
  activity02,
  activity03,
  activity04,
  activity05,
  activity06,
  activity07,
  activity08,
  activity09,
  activity10,
  activity11,
];

export function BaranActivitiesGallery() {
  return (
    <div className="space-y-4 pb-2">
      {activityPhotos.map((src, index) => (
        <article
          key={src}
          className="overflow-hidden rounded-3xl border border-white/70 bg-white/65 p-2.5 shadow-sm backdrop-blur"
        >
          <img
            src={src}
            alt={`کاری که دوست دارم با باران انجام بدهم ${index + 1}`}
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
