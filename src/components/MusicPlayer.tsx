import { useRef, useState, useEffect } from "react";

interface MusicPlayerProps {
  shouldPlay?: boolean; // true khi thiệp đã mở
}

const MusicPlayer = ({ shouldPlay = false }: MusicPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Cố gắng phát nhạc khi shouldPlay = true (sau khi mở thiệp)
  useEffect(() => {
    if (!shouldPlay || !audioRef.current) return;

    const playMusic = async () => {
      try {
        await audioRef.current!.play();
        setIsPlaying(true);
      } catch (err) {
        // Trình duyệt vẫn chặn → giữ nút Play để user bấm
        console.log("Autoplay bị chặn, chờ user bấm Play", err);
        setIsPlaying(false);
      }
    };

    playMusic();
  }, [shouldPlay]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          alert("Không thể phát nhạc. Hãy thử bấm lại.");
        });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/20 shadow-xl">
        <button
          onClick={togglePlay}
          className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white flex items-center justify-center text-xl shadow-lg active:scale-95 transition-transform"
        >
          {isPlaying ? "❚❚" : "▶"}
        </button>
      </div>

      <audio
        ref={audioRef}
        loop
        preload="auto"
        src="/musics/All I Want For Christmas Is You.mp3"
      />
    </div>
  );
};

export default MusicPlayer;