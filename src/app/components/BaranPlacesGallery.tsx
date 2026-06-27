import place01 from '@/assets/places-gallery/1.jpg';
import place02 from '@/assets/places-gallery/2.jpg';
import place03 from '@/assets/places-gallery/3.jpg';
import place04 from '@/assets/places-gallery/4.jpg';
import place05 from '@/assets/places-gallery/5.jpg';
import place06 from '@/assets/places-gallery/6.jpg';
import place07 from '@/assets/places-gallery/7.jpg';
import place08 from '@/assets/places-gallery/8.jpg';
import place09 from '@/assets/places-gallery/9.jpg';
import place10 from '@/assets/places-gallery/10.jpg';

const placePhotos = [
  place01,
  place02,
  place03,
  place04,
  place05,
  place06,
  place07,
  place08,
  place09,
  place10,
];

export function BaranPlacesGallery() {
  return (
    <div className="space-y-4 pb-2">
      {placePhotos.map((src, index) => (
        <article
          key={src}
          className="overflow-hidden rounded-3xl border border-white/70 bg-white/65 p-2.5 shadow-sm backdrop-blur"
        >
          <img
            src={src}
            alt={`جایی که دوست دارم با باران برویم ${index + 1}`}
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
