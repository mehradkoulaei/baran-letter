import { Search, Music, Pause, Play, SkipBack, SkipForward, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { motion } from 'motion/react';

interface SongOption {
  title: string;
}

interface TurntableMusicPlayerProps {
  currentSongIndex: number;
  isPlaying: boolean;
  songs: SongOption[];
  onSelectSong: (index: number) => void;
  onPrevious: () => void;
  onNext: () => void;
  onToggle: () => void;
}

export function TurntableMusicPlayer({
  currentSongIndex,
  isPlaying,
  songs,
  onSelectSong,
  onPrevious,
  onNext,
  onToggle,
}: TurntableMusicPlayerProps) {
  const activeSong = songs[currentSongIndex];
  const [songQuery, setSongQuery] = useState('');
  const visibleSongs = useMemo(
    () =>
      songs
        .map((song, index) => ({ ...song, index }))
        .filter((song) => song.title.toLowerCase().includes(songQuery.trim().toLowerCase())),
    [songQuery, songs],
  );

  return (
    <div className="mx-auto mt-10 w-full max-w-lg overflow-hidden rounded-[2rem] border border-white/75 bg-white/65 shadow-2xl shadow-rose-200/40 backdrop-blur-md">
      <div className="relative bg-gradient-to-br from-rose-100 via-pink-100 to-purple-100 p-4 sm:p-6">
        <div className="absolute inset-x-8 top-5 h-20 rounded-full bg-white/45 blur-2xl" aria-hidden="true" />

        <div className="relative grid items-center gap-4 sm:grid-cols-[1fr_1.1fr] sm:gap-5">
          <div className="relative mx-auto flex h-44 w-full max-w-[13rem] items-center justify-center rounded-[1.5rem] border border-white/55 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 shadow-inner sm:h-52 sm:max-w-[15rem] sm:rounded-[1.75rem]">
            <div className="turntable-shine" aria-hidden="true" />
            <div className={`turntable-record ${isPlaying ? 'is-playing' : ''}`} aria-hidden="true">
              <div className="turntable-record-label">
                <Music className="h-7 w-7 text-white/85" />
              </div>
            </div>

            <div className={`turntable-tonearm ${isPlaying ? 'is-playing' : ''}`} aria-hidden="true">
              <span className="turntable-tonearm-head" />
            </div>
          </div>

          <div className="text-center sm:text-right">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/65 px-3 py-1 text-xs text-rose-500 shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              پلی‌لیست کوچولوی ما
            </div>

            <h3 className="mx-auto max-w-[18rem] truncate text-2xl text-gray-800 sm:max-w-none sm:text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              {activeSong.title}
            </h3>

            <div className="mt-6 flex items-center justify-center gap-3 sm:justify-start">
              <motion.button
                whileHover={{ scale: 1.08, x: -2 }}
                whileTap={{ scale: 0.92 }}
                onClick={onPrevious}
                className="music-control-button bg-white/85 text-rose-500 shadow-md"
                aria-label="آهنگ قبلی"
              >
                <SkipForward className="h-5 w-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={onToggle}
                className={`music-play-button text-white shadow-lg ${
                  isPlaying
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                    : 'bg-gradient-to-r from-rose-400 to-pink-400'
                }`}
                aria-label={isPlaying ? 'مکث آهنگ' : 'پخش آهنگ'}
              >
                <motion.span
                  key={isPlaying ? 'pause' : 'play'}
                  initial={{ scale: 0.55, rotate: -18, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.22 }}
                >
                  {isPlaying ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7 translate-x-0.5" />}
                </motion.span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.08, x: 2 }}
                whileTap={{ scale: 0.92 }}
                onClick={onNext}
                className="music-control-button bg-white/85 text-rose-500 shadow-md"
                aria-label="آهنگ بعدی"
              >
                <SkipBack className="h-5 w-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/60 px-4 pb-2 pt-4 sm:px-5">
        <div className="mb-3 flex items-center justify-between text-xs text-gray-400">
          <span>{songs.length} آهنگ</span>
          <span>لیست ما</span>
        </div>

        <label className="relative block">
          <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-300" />
          <input
            value={songQuery}
            onChange={(event) => setSongQuery(event.target.value)}
            placeholder="جستجوی آهنگ..."
            className="w-full rounded-2xl border border-pink-100 bg-white/75 py-3 pl-4 pr-10 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-pink-300 focus:bg-white focus:ring-4 focus:ring-pink-100"
          />
        </label>
      </div>

      <div className="no-scrollbar max-h-72 space-y-2 overflow-y-auto px-4 pb-5 sm:max-h-80 sm:px-5">
        {visibleSongs.map((song) => {
          const isActive = song.index === currentSongIndex;

          return (
            <button
              key={song.title}
              type="button"
              onClick={() => onSelectSong(song.index)}
              className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 text-right transition ${
                isActive
                  ? 'border-pink-200 bg-pink-50/90 shadow-sm'
                  : 'border-white/70 bg-white/55 hover:border-pink-100 hover:bg-white/85'
              }`}
            >
              <span className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    isActive ? 'bg-gradient-to-br from-rose-400 to-purple-400 text-white' : 'bg-white text-rose-400'
                  }`}
                >
                  {isActive && isPlaying ? <Pause className="h-4 w-4" /> : <Music className="h-4 w-4" />}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-gray-700">{song.title}</span>
                  <span className="block text-xs text-gray-400">{isActive ? 'انتخاب شده' : 'برای انتخاب لمس کن'}</span>
                </span>
              </span>
              {isActive && <span className="h-2.5 w-2.5 rounded-full bg-pink-400 shadow-[0_0_0_5px_rgb(244_114_182_/_0.16)]" />}
            </button>
          );
        })}

        {visibleSongs.length === 0 && (
          <div className="rounded-2xl border border-dashed border-pink-100 bg-white/55 px-4 py-5 text-center text-sm text-gray-400">
            آهنگی با این اسم پیدا نشد
          </div>
        )}
      </div>
    </div>
  );
}
