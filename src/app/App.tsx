import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { PromiseCard } from '@/app/components/PromiseCard';
import { BaranActivitiesGallery } from '@/app/components/BaranActivitiesGallery';
import { FloatingStickers } from '@/app/components/FloatingStickers';
import { BaranPhotoMarquee } from '@/app/components/BaranPhotoMarquee';
import { BaranPlacesGallery } from '@/app/components/BaranPlacesGallery';
import { BaranReminderGallery } from '@/app/components/BaranReminderGallery';
import { BaranThoughtGallery } from '@/app/components/BaranThoughtGallery';
import { TurntableMusicPlayer } from '@/app/components/TurntableMusicPlayer';
import babyDollSong from '@/assets/audio/baby-doll-i-cant-move-on.mp3';
import creepSong from '@/assets/audio/creep-joyamusic.mp3';
import ahangKhanoom from '@/assets/audio/playlist/ahang-khanoom-del-be-to-bastam.mp3';
import setareBaron from '@/assets/audio/playlist/ahange-setare-baron-kon.mp3';
import baManBeraghs from '@/assets/audio/playlist/ba-man-beraghs.mp3';
import dracula from '@/assets/audio/playlist/dracula-tame-impala.mp3';
import ahooyeVahshi from '@/assets/audio/playlist/faramarz-aslani-ahooye-vahshi.mp3';
import goorHoomaan from '@/assets/audio/playlist/goor-hoomaan.mp3';
import hereComesTheSun from '@/assets/audio/playlist/here-comes-the-sun.mp3';
import hoomaanFardaYerooz from '@/assets/audio/playlist/hoomaan-farda-yerooz.mp3';
import hoomaanRaft from '@/assets/audio/playlist/hoomaan-raft-hame-roozaye-khoob.mp3';
import kasiMeseToNis from '@/assets/audio/playlist/kasi-mese-to-nis.mp3';
import khabarat from '@/assets/audio/playlist/khabarat-alternative-version.mp3';
import khooneyeMan from '@/assets/audio/playlist/khooneye-man.mp3';
import letItHappen from '@/assets/audio/playlist/let-it-happen-tame-impala.mp3';
import meyModel from '@/assets/audio/playlist/mey-model.mp3';
import feelItStill from '@/assets/audio/playlist/portugal-the-man-feel-it-still.mp3';
import jigsaw from '@/assets/audio/playlist/radiohead-jigsaw-falling-into-place.mp3';
import takeMeThere from '@/assets/audio/playlist/take-me-there.m4a';
import toFaghadBash from '@/assets/audio/playlist/to-faghad-bash.mp3';
import zaneIrooni from '@/assets/audio/playlist/zane-irooni.mp3';
import yesSticker from '@/assets/stickers/sticker-8.webm';

const loveSongs = [
  {
    title: 'Baby doll – I can’t move on',
    src: babyDollSong,
  },
  {
    title: 'Creep',
    src: creepSong,
  },
  { title: 'Here Comes The Sun', src: hereComesTheSun },
  { title: 'Let It Happen', src: letItHappen },
  { title: 'Jigsaw Falling Into Place', src: jigsaw },
  { title: 'Raft Hame Roozaye Khoob', src: hoomaanRaft },
  { title: 'Ahooye Vahshi', src: ahooyeVahshi },
  { title: 'Kasi Mese To Nis', src: kasiMeseToNis },
  { title: 'Setare Baron Kon', src: setareBaron },
  { title: 'Farda Yerooz', src: hoomaanFardaYerooz },
  { title: 'Khooneye Man', src: khooneyeMan },
  { title: 'To Faghad Bash', src: toFaghadBash },
  { title: 'Ba Man Beraghs', src: baManBeraghs },
  { title: 'Khanoom Del Be To Bastam', src: ahangKhanoom },
  { title: 'Take Me There', src: takeMeThere },
  { title: 'Khabarat', src: khabarat },
  { title: 'Goor', src: goorHoomaan },
  { title: 'Zane Irooni', src: zaneIrooni },
  { title: 'Feel It Still', src: feelItStill },
  { title: 'Mey', src: meyModel },
  { title: 'Dracula', src: dracula },
];

export default function App() {
  const [showLetter, setShowLetter] = useState(false);
  const [currentParagraph, setCurrentParagraph] = useState(0);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null);
  const [shouldReturnToQuestion, setShouldReturnToQuestion] = useState(false);
  const letterRef = useRef<HTMLDivElement>(null);
  const finalQuestionRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const letterParagraphs = [
    'سلام قربونت برم، من فقط می خواستم یه چند دیقه ای از وقتت رو داشته باشم که بهت بگم چقدر برام ازشمندی. هر روزی که با تو میگذروم برای من یه هدیه هستش و من واقعا میخواستم بهت نشون بدم که چقدر برام مهمه این مدتی که با هم میگذرونیم',
    'من خیلی خوشحالم از اینکه باعث خوشحالیم میشی حتی در بدترین روز ها. تو یه قابلیتی داری که هرچیزی رو برای من جالب بکنی',
    'من بهت قول میدم هر موقعی که نیاز داشته باشی کنارت باشم، برای دنبال کردن رویاهات، و هر موقعیتی که بتونم.',
    'مرسی که خودت هستی، نسبت به من انقدر مهربونی، و بخاطر اینکه هر روزم رو روشن تر میکنی. نمیتونم صبر کنم که خاطرات قشنگ تر بیشتری باهات بسازم',
  ];

  const playMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.58;
    audio
      .play()
      .then(() => setIsPlayingMusic(true))
      .catch(() => {
        setIsPlayingMusic(false);
      });
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      playMusic();
      return;
    }

    audio.pause();
    setIsPlayingMusic(false);
  };

  const selectSong = (index: number) => {
    setCurrentSongIndex(index);

    if (isPlayingMusic) {
      window.setTimeout(playMusic, 0);
    }
  };

  const playPreviousSong = () => {
    setCurrentSongIndex((index) => (index === 0 ? loveSongs.length - 1 : index - 1));
  };

  const playNextSong = () => {
    setCurrentSongIndex((index) => (index + 1) % loveSongs.length);
  };

  useEffect(() => {
    playMusic();

    const unlockAudio = () => playMusic();
    window.addEventListener('pointerdown', unlockAudio, { once: true });
    window.addEventListener('touchstart', unlockAudio, { once: true });
    window.addEventListener('keydown', unlockAudio, { once: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, []);

  useEffect(() => {
    if (!isPlayingMusic) return;

    const playTimer = window.setTimeout(playMusic, 0);

    return () => window.clearTimeout(playTimer);
  }, [currentSongIndex]);

  useEffect(() => {
    if (!showLetter) return;

    const scrollTimer = window.setTimeout(() => scrollToSection(letterRef), 450);

    return () => window.clearTimeout(scrollTimer);
  }, [showLetter]);

  useEffect(() => {
    if (!shouldReturnToQuestion || answer) return;

    window.scrollTo({ top: 0, behavior: 'auto' });

    const returnTimer = window.setTimeout(() => {
      finalQuestionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setShouldReturnToQuestion(false);
    }, 180);

    return () => window.clearTimeout(returnTimer);
  }, [answer, shouldReturnToQuestion]);

  const handleNextParagraph = () => {
    if (currentParagraph >= letterParagraphs.length - 1) return;

    setCurrentParagraph((paragraph) => Math.min(paragraph + 1, letterParagraphs.length - 1));
  };

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const chooseAgain = () => {
    setShouldReturnToQuestion(true);
    setAnswer(null);
  };

  if (answer) {
    return (
      <div dir="rtl" className="relative min-h-screen overflow-hidden bg-gradient-to-b from-rose-50 via-pink-50 to-purple-50 px-4 py-12" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <audio ref={audioRef} src={loveSongs[currentSongIndex].src} autoPlay preload="metadata" playsInline onEnded={playNextSong} />
        <FloatingStickers />
        <section className="relative z-10 flex min-h-[calc(100vh-6rem)] items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-2xl rounded-3xl border border-pink-100 bg-white/85 p-8 text-center shadow-2xl backdrop-blur-sm md:p-12"
          >
            {answer === 'yes' ? (
              <>
                <video
                  src={yesSticker}
                  className="mx-auto mb-8 h-44 w-44 rounded-3xl object-contain md:h-56 md:w-56"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                <h1 className="text-4xl text-gray-800 md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                  آفریییین درستتت انتخاببب کردی
                </h1>
              </>
            ) : (
              <h1 className="text-4xl leading-relaxed text-gray-800 md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                اشتباه انتخاب کردی خانوم خوشگله دیگه الان برای این کارا دیره
              </h1>
            )}
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={chooseAgain}
              className="mt-8 rounded-full border border-rose-200 bg-white/80 px-10 py-4 text-lg text-rose-500 shadow-lg transition-all hover:shadow-xl"
            >
              {answer === 'yes' ? 'نیاز به انتخاب دوباره نیست' : 'انتخاب دوباره'}
            </motion.button>
          </motion.div>
        </section>
      </div>
    );
  }

  return (
    <div dir="rtl" className="relative isolate min-h-screen overflow-hidden bg-gradient-to-b from-rose-50 via-pink-50 to-purple-50" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <audio ref={audioRef} src={loveSongs[currentSongIndex].src} autoPlay preload="metadata" playsInline onEnded={playNextSong} />
      <FloatingStickers />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="mb-6"
            >
              <Sparkles className="w-12 h-12 mx-auto text-pink-400 mb-4" />
            </motion.div>

            <h1
              className="text-6xl md:text-7xl mb-6 text-gray-800"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              سلام خوشگله
            </h1>

            <p className="text-xl text-gray-600 mb-12" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              با تو هرکاری که بخوام رو میتونم انجام بدم
            </p>

            <AnimatePresence mode="wait">
              {!showLetter ? (
                <motion.button
                  key="open-btn"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    playMusic();
                    setShowLetter(true);
                  }}
                  className="bg-gradient-to-r from-pink-400 to-rose-400 text-white px-12 py-5 rounded-full shadow-lg hover:shadow-xl transition-all text-lg"
                >
                  Open letter
                </motion.button>
              ) : (
                <motion.div
                  key="opened"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-pink-400 text-lg"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  ✨ بیا پایین‌تر خوشگله ✨
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Love Letter Section */}
      <AnimatePresence>
        {showLetter && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 py-20 px-4"
          >
            <div ref={letterRef} className="max-w-3xl mx-auto">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 border border-pink-100"
              >
                <div className="mb-8">
                  <h2
                    className="text-4xl mb-4 text-gray-800 text-center"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    A Letter for You
                  </h2>
                  <div className="flex justify-center gap-2">
                    <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
                    <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
                    <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
                  </div>
                </div>

                <motion.div layout className="space-y-6 text-gray-700 leading-relaxed text-lg">
                  <AnimatePresence initial={false}>
                    {letterParagraphs.slice(0, currentParagraph + 1).map((paragraph, index) => (
                      <motion.p
                        key={index}
                        layout
                        initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{
                          duration: 0.9,
                          ease: [0.22, 1, 0.36, 1],
                          layout: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                        }}
                        className="mb-4"
                      >
                        {paragraph}
                      </motion.p>
                    ))}
                  </AnimatePresence>
                </motion.div>

                {currentParagraph < letterParagraphs.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 text-center"
                  >
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleNextParagraph}
                      className="bg-gradient-to-r from-pink-300 to-rose-300 text-white px-8 py-3 rounded-full shadow-md hover:shadow-lg transition-all"
                    >
                      Next 💗
                    </motion.button>
                  </motion.div>
                )}

                {currentParagraph === letterParagraphs.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 text-right"
                  >
                    <p className="text-gray-600 italic" style={{ fontFamily: "'Caveat', cursive", fontSize: '1.25rem' }}>
                      Always yours, <br />
                      mehrad 💕
                    </p>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {showLetter && <BaranPhotoMarquee />}

      {/* Promises Section */}
      {showLetter && (
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 py-20 px-4"
        >
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl mb-4 text-gray-800 text-center"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              نگاه من به وجود تو
            </motion.h2>
            <p className="text-center text-gray-600 mb-12 text-lg">
              روی هر کادر تا بزن افکار منو ببینی💖
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <PromiseCard
                emojiIcon="🌕"
                title="جوری که من میبینمت"
                backContent={<BaranThoughtGallery />}
                delay={0.1}
              />
              <PromiseCard
                emojiIcon="🌗"
                title="چیزایی که تو رو یادم میندازن"
                backContent={<BaranReminderGallery />}
                delay={0.2}
              />
              <PromiseCard
                emojiIcon="🌘"
                title="کارایی که دوست دارم باهم انجام بدیم"
                backContent={<BaranActivitiesGallery />}
                delay={0.3}
              />
              <PromiseCard
                emojiIcon="🌑"
                title="جاهایی که دوست دارم باهم بریم"
                backContent={<BaranPlacesGallery />}
                delay={0.4}
              />
            </div>
          </div>
        </motion.section>
      )}

      {/* Car Concert Section */}
      {showLetter && (
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 py-20 px-4"
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl shadow-xl p-8 md:p-12 border border-purple-200"
            >
              <div className="text-center">
                <h2
                  className="text-4xl mb-6 text-gray-800"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  به نظرم این ها آهنگ های ماعه
                </h2>

                <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
                  من از گوش دادن به تک تکشون لذت میبرم تورو نمیدونم
                </p>

                <TurntableMusicPlayer
                  currentSongIndex={currentSongIndex}
                  isPlaying={isPlayingMusic}
                  songs={loveSongs}
                  onSelectSong={selectSong}
                  onPrevious={playPreviousSong}
                  onNext={playNextSong}
                  onToggle={toggleMusic}
                />
              </div>
            </motion.div>
          </div>
        </motion.section>
      )}

      {/* Final Emotional Section */}
      {showLetter && (
        <motion.section
          ref={finalQuestionRef}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 py-32 px-4"
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.h2
                animate={{
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="text-5xl md:text-6xl mb-8 text-gray-800 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                من قربون تو برم؟
              </motion.h2>

              <div className="mb-8 flex flex-col justify-center gap-4 sm:flex-row">
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setAnswer('yes')}
                  className="bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 text-white px-16 py-5 rounded-full shadow-xl hover:shadow-2xl transition-all text-xl"
                >
                  آره
                </motion.button>

                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setAnswer('no')}
                  className="bg-white/80 text-rose-500 px-16 py-5 rounded-full shadow-xl border border-rose-200 hover:shadow-2xl transition-all text-xl"
                >
                  نه
                </motion.button>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="text-2xl text-gray-600"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                Always and forever.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
                className="mt-12 flex justify-center gap-2"
              >
                {[...Array(7)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [0, -20, 0],
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  >
                    <Heart className="w-6 h-6 text-pink-400 fill-pink-400" />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </motion.section>
      )}
    </div>
  );
}
