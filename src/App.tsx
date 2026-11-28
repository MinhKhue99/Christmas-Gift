import { useRef, useState } from "react";
import ChristmasTree from "./components/ChristmasTree";
import Cover from "./components/Cover";
import MemoryGallery from "./components/MemoryGallery";
import MusicPlayer from "./components/MusicPlayer";
import Snowfall from "./components/Snowfall";
// import Snowfall, ChristmasTree, MemoryGallery như hiện tại của bạn

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch((err) => {
        console.log("Không thể phát nhạc:", err);
        setIsPlaying(false);
      });
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      playAudio();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a1628] via-[#1a2744] to-[#0d1b2a] text-white overflow-x-hidden relative">
      {/* Thẻ audio luôn tồn tại sẵn để mobile nhận user gesture ngay khi bấm Mở Thiệp */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        playsInline
        src="/musics/All%20I%20Want%20For%20Christmas%20Is%20You.mp3"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Bìa thiệp - hiện trước */}
      {!isOpened && (
        <Cover onOpenStart={playAudio} onOpen={() => setIsOpened(true)} />
      )}

      {/* Nội dung chính - chỉ hiện sau khi mở */}
      {isOpened && (
        <>
          <Snowfall />

          <header className="relative z-10 pt-14 pb-8 px-4 text-center animate-fade-in">
            <h1 className="font-merry text-5xl md:text-7xl leading-[1.5] py-2">
              Merry Christmas
            </h1>

            <p className="mt-3 text-lg md:text-xl text-yellow-100/90 tracking-wide">
              Gửi một chút ấm áp cho em giữa mùa đông này. Giáng Sinh an lành
              nhé! ✨
            </p>
          </header>

          <main className="relative z-10 flex flex-col items-center px-4 pb-20 animate-fade-in">
            <div className="my-6">
              <ChristmasTree />
            </div>

            <div className="mt-10 max-w-2xl text-center bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">
              <p className="text-lg md:text-xl leading-relaxed text-yellow-50">
                ✨ Mùa đông năm nay hình như ấm hơn một chút, có lẽ vì sự xuất
                hiện của em. Chúc em có một mùa Giáng Sinh thật nhiều niềm vui
                và luôn rạng rỡ thế này nhé!
              </p>
              <p className="mt-4 text-yellow-200/80 italic">
                Hope your Christmas is as wonderful as you are 💫
              </p>
            </div>

            <MemoryGallery />
          </main>

          <MusicPlayer isPlaying={isPlaying} onToggle={togglePlay} />

          <footer className="relative z-10 text-center py-6 text-sm text-white/50">
            Made with ❤️ for someone a little special
          </footer>
        </>
      )}
    </div>
  );
}

export default App;
