import { useState } from "react";

interface CoverProps {
  onOpen: () => void;
}

interface Particle {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  type: "petal" | "sparkle" | "snow";
  color: string;
  rotation: number;
}

const Cover = ({ onOpen }: CoverProps) => {
  const [isOpening, setIsOpening] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  const createParticles = (): Particle[] => {
    const colors = [
      "#b91c1c",
      "#166534",
      "#ca8a04",
      "#fef3c7",
      "#fde68a",
      "#fecaca",
    ];
    const types: ("petal" | "sparkle" | "snow")[] = [
      "petal",
      "sparkle",
      "snow",
    ];

    return Array.from({ length: 48 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.8,
      duration: 2.2 + Math.random() * 2.5,
      size: 8 + Math.random() * 14,
      type: types[Math.floor(Math.random() * types.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
    }));
  };

  const handleOpen = () => {
    // Tạo particles ngay tại đây (không dùng useEffect)
    setParticles(createParticles());
    setIsOpening(true);

    // Đợi animation xong rồi mới chuyển sang nội dung
    setTimeout(() => {
      onOpen();
    }, 1400);
  };

  return (
  <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
    {/* ===== NỀN CHÍNH ===== */}
    <div className="absolute inset-0 bg-gradient-to-b from-[#0b1a12] via-[#12261c] to-[#0a130f]" />

    {/* Lớp ánh sáng mềm ở giữa */}
    <div
      className="absolute inset-0 opacity-40"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% 45%, rgba(34, 80, 50, 0.45) 0%, transparent 70%)',
      }}
    />

    {/* Lớp ánh sáng vàng nhẹ phía trên */}
    <div
      className="absolute inset-0 opacity-25"
      style={{
        background:
          'radial-gradient(ellipse 70% 40% at 50% 15%, rgba(202, 138, 4, 0.18) 0%, transparent 65%)',
      }}
    />

    {/* Particles nền (luôn chạy nhẹ khi chưa mở) */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-amber-200/30 animate-float-slow"
          style={{
            width: `${4 + (i % 5)}px`,
            height: `${4 + (i % 5)}px`,
            left: `${(i * 17) % 100}%`,
            top: `${(i * 23) % 100}%`,
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${6 + (i % 5)}s`,
          }}
        />
      ))}
    </div>

    {/* ===== PARTICLES KHI MỞ THIỆP ===== */}
    {particles.length > 0 && (
      <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute animate-fall-particle"
            style={{
              left: `${p.left}%`,
              top: '-5%',
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              fontSize: `${p.size}px`,
              color: p.color,
              transform: `rotate(${p.rotation}deg)`,
            }}
          >
            {p.type === 'petal' && '❀'}
            {p.type === 'sparkle' && '✦'}
            {p.type === 'snow' && '❄'}
          </div>
        ))}
      </div>
    )}

    {/* ===== THIỆP ===== */}
    <div
      className={`relative w-[90%] max-w-[380px] h-[640px] transition-all duration-1100 ease-in-out ${
        isOpening ? 'scale-90 opacity-0' : 'scale-100 opacity-100'
      }`}
      style={{ perspective: '1200px' }}
    >
      {/* Left panel */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 rounded-l-2xl origin-right transition-transform duration-1100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpening ? '-rotate-y-95' : 'rotate-y-0'
        }`}
        style={{
          transformStyle: 'preserve-3d',
          background: 'linear-gradient(145deg, #f8f1e3 0%, #e8d9b8 100%)',
          boxShadow: '4px 0 20px rgba(0,0,0,0.25)',
        }}
      />

      {/* Right panel */}
      <div
        className={`absolute inset-y-0 right-0 w-1/2 rounded-r-2xl origin-left transition-transform duration-1100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpening ? 'rotate-y-95' : 'rotate-y-0'
        }`}
        style={{
          transformStyle: 'preserve-3d',
          background: 'linear-gradient(215deg, #f8f1e3 0%, #e8d9b8 100%)',
          boxShadow: '-4px 0 20px rgba(0,0,0,0.25)',
        }}
      />

      {/* Nội dung bìa */}
      <div className="absolute inset-0 flex flex-col items-center justify-between py-12 px-6 z-10 pointer-events-none">
        {/* Top */}
        <div className="text-center">
          <p
            className="text-2xl md:text-3xl italic tracking-wide"
            style={{
              fontFamily: 'Georgia, serif',
              color: '#7f1d1d',
              textShadow: '0 1px 1px rgba(255,255,255,0.3)',
            }}
          >
            Merry Christmas
          </p>
          <div className="mt-3 w-20 h-px mx-auto bg-gradient-to-r from-transparent via-[#9a3412] to-transparent" />
        </div>

        {/* Middle - có tên Thanh Huyền */}
        <div className="text-center space-y-5">
          <div>
            <p className="text-sm tracking-[0.2em] uppercase mb-2" style={{ color: '#9a3412' }}>
              Gửi đến
            </p>
            <h2
              className="text-3xl md:text-4xl font-medium leading-tight"
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                color: '#7f1d1d',
              }}
            >
              Thanh Huyền
            </h2>
          </div>

          <div className="w-14 h-px mx-auto bg-gradient-to-r from-transparent via-[#9a3412]/80 to-transparent" />

          <h1
            className="text-2xl md:text-[2.1rem] leading-snug font-medium"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              color: '#14532d',
            }}
          >
            Chúc Mừng
            <br />
            Giáng Sinh
          </h1>

          <p className="text-sm tracking-[0.22em] uppercase" style={{ color: '#9a3412' }}>
            An lành • Hạnh phúc
          </p>
        </div>

        {/* Seal + Button */}
        <div className="flex flex-col items-center gap-7">
          <div className="relative">
            <div
              className="w-[68px] h-[68px] rounded-full flex items-center justify-center shadow-xl border-[3px]"
              style={{
                background: 'radial-gradient(circle at 35% 35%, #b91c1c, #7f1d1d 70%)',
                borderColor: '#ca8a04',
                boxShadow:
                  '0 6px 20px rgba(127, 29, 29, 0.5), inset 0 2px 6px rgba(255,255,255,0.15)',
              }}
            >
              <span className="text-2xl text-amber-100 drop-shadow">🎄</span>
            </div>
            <div
              className="absolute inset-0 rounded-full blur-xl -z-10 opacity-60"
              style={{ background: '#b91c1c' }}
            />
          </div>

          <button
            onClick={handleOpen}
            disabled={isOpening}
            className="pointer-events-auto px-9 py-2.5 rounded-full text-sm tracking-[0.2em] uppercase transition-all duration-300 disabled:opacity-50"
            style={{
              border: '1.5px solid #9a3412',
              color: '#7f1d1d',
              background: 'rgba(255, 248, 240, 0.7)',
              boxShadow: '0 4px 12px rgba(127, 29, 29, 0.15)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#7f1d1d'
              e.currentTarget.style.color = '#fef3c7'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 248, 240, 0.7)'
              e.currentTarget.style.color = '#7f1d1d'
            }}
          >
            Mở Thiệp
          </button>
        </div>

        <p className="text-xs tracking-wider" style={{ color: '#9a3412' }}>
          Gửi đến em… những điều tốt đẹp nhất💖
        </p>
      </div>

      {/* Đường chỉ giữa */}
      <div
        className="absolute inset-y-10 left-1/2 w-px -translate-x-1/2 z-20"
        style={{
          background: 'linear-gradient(to bottom, transparent, #9a3412aa, transparent)',
        }}
      />
    </div>
  </div>
)
  
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
//       {/* Background */}
//       <div className="absolute inset-0 bg-gradient-to-b from-[#0c1a14] via-[#13261c] to-[#0a120e]" />

//       {/* Particles */}
//       {particles.length > 0 && (
//         <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
//           {particles.map((p) => (
//             <div
//               key={p.id}
//               className="absolute animate-fall-particle"
//               style={{
//                 left: `${p.left}%`,
//                 top: "-5%",
//                 animationDelay: `${p.delay}s`,
//                 animationDuration: `${p.duration}s`,
//                 fontSize: `${p.size}px`,
//                 color: p.color,
//                 transform: `rotate(${p.rotation}deg)`,
//               }}
//             >
//               {p.type === "petal" && "❀"}
//               {p.type === "sparkle" && "✦"}
//               {p.type === "snow" && "❄"}
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Phần thiệp giữ nguyên như trước */}
//       <div
//         className={`relative w-[90%] max-w-[380px] h-[640px] transition-all duration-1100 ease-in-out ${
//           isOpening ? "scale-90 opacity-0" : "scale-100 opacity-100"
//         }`}
//         style={{ perspective: "1200px" }}
//       >
//         {/* Left panel */}
//         <div
//           className={`absolute inset-y-0 left-0 w-1/2 rounded-l-2xl origin-right transition-transform duration-1100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
//             isOpening ? "-rotate-y-95" : "rotate-y-0"
//           }`}
//           style={{
//             transformStyle: "preserve-3d",
//             background: "linear-gradient(145deg, #f8f1e3 0%, #e8d9b8 100%)",
//             boxShadow: "4px 0 20px rgba(0,0,0,0.25)",
//           }}
//         />

//         {/* Right panel */}
//         <div
//           className={`absolute inset-y-0 right-0 w-1/2 rounded-r-2xl origin-left transition-transform duration-1100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
//             isOpening ? "rotate-y-95" : "rotate-y-0"
//           }`}
//           style={{
//             transformStyle: "preserve-3d",
//             background: "linear-gradient(215deg, #f8f1e3 0%, #e8d9b8 100%)",
//             boxShadow: "-4px 0 20px rgba(0,0,0,0.25)",
//           }}
//         />

//         {/* Nội dung bìa (giữ nguyên) */}
//         <div className="absolute inset-0 flex flex-col items-center justify-between py-12 px-6 z-10 pointer-events-none">
//           {/* ... phần text + seal + button giống như trước ... */}

//           {/* Top */}
//           <div className="text-center">
//             <p
//               className="text-2xl md:text-3xl italic tracking-wide"
//               style={{
//                 fontFamily: "Georgia, serif",
//                 color: "#7f1d1d",
//                 textShadow: "0 1px 1px rgba(255,255,255,0.3)",
//               }}
//             >
//               Merry Christmas
//             </p>
//             <div className="mt-3 w-20 h-px mx-auto bg-gradient-to-r from-transparent via-[#9a3412] to-transparent" />
//           </div>

//           {/* Middle */}
//           {/* <div className="text-center space-y-4">
//             <h1
//               className="text-3xl md:text-[2.6rem] leading-tight font-medium"
//               style={{
//                 fontFamily: 'Georgia, "Times New Roman", serif',
//                 color: '#14532d',
//               }}
//             >
//               Chúc Mừng
//               <br />
//               Giáng Sinh
//             </h1>
//             <p className="text-sm tracking-[0.25em] uppercase" style={{ color: '#9a3412' }}>
//               An lành • Hạnh phúc
//             </p>
//           </div> */}
//           {/* Middle */}
//           <div className="text-center space-y-5">
//             <div>
//               <p
//                 className="text-sm tracking-[0.2em] uppercase mb-2"
//                 style={{ color: "#9a3412" }}
//               >
//                 Gửi đến
//               </p>
//               <h2
//                 className="text-3xl md:text-4xl font-medium leading-tight"
//                 style={{
//                   fontFamily: 'Georgia, "Times New Roman", serif',
//                   color: "#7f1d1d",
//                 }}
//               >
//                 Thanh Huyền
//               </h2>
//             </div>

//             <div className="w-14 h-px mx-auto bg-gradient-to-r from-transparent via-[#9a3412]/80 to-transparent" />

//             <h1
//               className="text-2xl md:text-[2.1rem] leading-snug font-medium"
//               style={{
//                 fontFamily: 'Georgia, "Times New Roman", serif',
//                 color: "#14532d",
//               }}
//             >
//               Chúc Mừng
//               <br />
//               Giáng Sinh
//             </h1>

//             <p
//               className="text-sm tracking-[0.22em] uppercase"
//               style={{ color: "#9a3412" }}
//             >
//               An lành • Hạnh phúc
//             </p>
//           </div>

//           {/* Seal + Button */}
//           <div className="flex flex-col items-center gap-7">
//             <div className="relative">
//               <div
//                 className="w-[68px] h-[68px] rounded-full flex items-center justify-center shadow-xl border-[3px]"
//                 style={{
//                   background:
//                     "radial-gradient(circle at 35% 35%, #b91c1c, #7f1d1d 70%)",
//                   borderColor: "#ca8a04",
//                   boxShadow:
//                     "0 6px 20px rgba(127, 29, 29, 0.5), inset 0 2px 6px rgba(255,255,255,0.15)",
//                 }}
//               >
//                 <span className="text-2xl text-amber-100 drop-shadow">🎄</span>
//               </div>
//               <div
//                 className="absolute inset-0 rounded-full blur-xl -z-10 opacity-60"
//                 style={{ background: "#b91c1c" }}
//               />
//             </div>

//             <button
//               onClick={handleOpen}
//               disabled={isOpening}
//               className="pointer-events-auto px-9 py-2.5 rounded-full text-sm tracking-[0.2em] uppercase transition-all duration-300 disabled:opacity-50"
//               style={{
//                 border: "1.5px solid #9a3412",
//                 color: "#7f1d1d",
//                 background: "rgba(255, 248, 240, 0.7)",
//                 boxShadow: "0 4px 12px rgba(127, 29, 29, 0.15)",
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.background = "#7f1d1d";
//                 e.currentTarget.style.color = "#fef3c7";
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.background = "rgba(255, 248, 240, 0.7)";
//                 e.currentTarget.style.color = "#7f1d1d";
//               }}
//             >
//               Mở Thiệp
//             </button>
//           </div>
//         </div>

//         {/* Đường chỉ giữa */}
//         <div
//           className="absolute inset-y-10 left-1/2 w-px -translate-x-1/2 z-20"
//           style={{
//             background:
//               "linear-gradient(to bottom, transparent, #9a3412aa, transparent)",
//           }}
//         />
//       </div>
//     </div>
//   );
};

export default Cover;
