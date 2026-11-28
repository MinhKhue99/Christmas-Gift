import { useRef, useState } from "react";

const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        alert("Trình duyệt chặn autoplay. Hãy bấm Play thủ công.");
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl">
        <div className="flex items-center gap-3">
          <button
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white flex items-center justify-center text-xl shadow-lg hover:scale-110 transition-transform"
          >
            {isPlaying ? "❚❚" : "▶"}
          </button>
        </div>
      </div>

      <audio
        ref={audioRef}
        loop
        autoPlay
        preload="auto"
        src="/src/public/musics/All I Want For Christmas Is You.mp3"
      />
    </div>
  );
};

export default MusicPlayer;
