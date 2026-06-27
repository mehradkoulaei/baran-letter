import hair from '@/assets/thought-gallery/۱-موهات.jpg';
import eyes from '@/assets/thought-gallery/۲-چشمات.jpg';
import eyeSpark from '@/assets/thought-gallery/۳-برق چشم هات.jpg';
import nose from '@/assets/thought-gallery/۴-بینیت.jpg';
import lips from '@/assets/thought-gallery/۵-لب هات.jpg';
import teeth from '@/assets/thought-gallery/۶-دندون هات.jpg';
import hands from '@/assets/thought-gallery/۷- دست هات.jpg';
import body from '@/assets/thought-gallery/۸-بدنت.jpg';
import smile from '@/assets/thought-gallery/۹-لبخندت.jpg';
import anger from '@/assets/thought-gallery/۱۰-عصبانیتت.jpg';
import sadness from '@/assets/thought-gallery/۱۱-غمت.jpg';
import tears from '@/assets/thought-gallery/۱۲-اشکات.jpg';
import joy from '@/assets/thought-gallery/۱۳-ذوقت.jpg';
import softness from '@/assets/thought-gallery/۱۴-مظلومیتت.jpg';
import innerChild from '@/assets/thought-gallery/۱۵-کودک درونت.jpg';
import laughs from '@/assets/thought-gallery/۱۶-خنده هات.jpg';

const thoughtGalleryPhotos = [
  { src: hair, title: 'موهات' },
  { src: eyes, title: 'چشمات' },
  { src: eyeSpark, title: 'برق چشم هات' },
  { src: nose, title: 'بینیت' },
  { src: lips, title: 'لب هات' },
  { src: teeth, title: 'دندون هات' },
  { src: hands, title: 'دست هات' },
  { src: body, title: 'بدنت' },
  { src: smile, title: 'لبخندت' },
  { src: anger, title: 'عصبانیتت' },
  { src: sadness, title: 'غمت' },
  { src: tears, title: 'اشکات' },
  { src: joy, title: 'ذوقت' },
  { src: softness, title: 'مظلومیتت' },
  { src: innerChild, title: 'کودک درونت' },
  { src: laughs, title: 'خنده هات' },
];

export function BaranThoughtGallery() {
  return (
    <div dir="rtl" className="space-y-4 pb-2 text-right">
      {thoughtGalleryPhotos.map((photo) => (
        <article
          key={photo.title}
          className="overflow-hidden rounded-3xl border border-white/70 bg-white/65 p-2.5 shadow-sm backdrop-blur"
        >
          <h4
            className="mb-2.5 text-center text-lg text-gray-700"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {photo.title}
          </h4>
          <img
            src={photo.src}
            alt={`قابی از ${photo.title} باران`}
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
