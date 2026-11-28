import { useState } from 'react'

const ChristmasScene = () => {
  const [snowflakes] = useState(() =>
  Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 4 + Math.random() * 4,
    size: 6 + Math.random() * 10,
  }))
)

  return (
    <div className="relative w-full max-w-md mx-auto h-[420px] select-none">
      {/* ===== TUYẾT RƠI QUANH CÂY ===== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {snowflakes.map((flake) => (
          <div
            key={flake.id}
            className="absolute text-white/80 animate-snowfall-local"
            style={{
              left: `${flake.left}%`,
              fontSize: `${flake.size}px`,
              animationDelay: `${flake.delay}s`,
              animationDuration: `${flake.duration}s`,
            }}
          >
            ❄
          </div>
        ))}
      </div>

      {/* ===== CÂY THÔNG + ĐÈN LẤP LÁNH ===== */}
      <div className="absolute left-1/2 top-6 -translate-x-1/2 z-10">
        {/* Ngôi sao */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-5xl animate-twinkle origin-center">
          ⭐
        </div>

        {/* Cây thông SVG */}
        <svg width="180" height="220" viewBox="0 0 180 220" className="drop-shadow-lg">
          {/* Tầng 1 */}
          <path d="M90 20 L130 70 L50 70 Z" fill="#22c55e" />
          {/* Tầng 2 */}
          <path d="M90 50 L145 110 L35 110 Z" fill="#16a34a" />
          {/* Tầng 3 */}
          <path d="M90 85 L160 160 L20 160 Z" fill="#15803d" />
          {/* Thân */}
          <rect x="78" y="160" width="24" height="35" rx="3" fill="#92400e" />

          {/* Đèn lấp lánh */}
          <circle cx="70" cy="55" r="4" fill="#fbbf24" className="animate-twinkle-light" />
          <circle cx="110" cy="60" r="4" fill="#f87171" className="animate-twinkle-light" style={{ animationDelay: '0.4s' }} />
          <circle cx="65" cy="95" r="4" fill="#60a5fa" className="animate-twinkle-light" style={{ animationDelay: '0.8s' }} />
          <circle cx="115" cy="100" r="4" fill="#fbbf24" className="animate-twinkle-light" style={{ animationDelay: '1.2s' }} />
          <circle cx="55" cy="130" r="4" fill="#f472b6" className="animate-twinkle-light" style={{ animationDelay: '0.6s' }} />
          <circle cx="125" cy="135" r="4" fill="#fbbf24" className="animate-twinkle-light" style={{ animationDelay: '1s' }} />
          <circle cx="80" cy="145" r="4" fill="#4ade80" className="animate-twinkle-light" style={{ animationDelay: '1.5s' }} />
          <circle cx="100" cy="150" r="4" fill="#f87171" className="animate-twinkle-light" style={{ animationDelay: '0.3s' }} />
        </svg>
      </div>

      {/* ===== NHÂN VẬT SVG ===== */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center items-end gap-1 md:gap-3 z-20">
        {/* Ông già Noel */}
        <div className="animate-bounce-gentle">
          <SantaSVG />
        </div>

        {/* Người tuyết */}
        <div className="animate-bounce-gentle" style={{ animationDelay: '0.35s' }}>
          <SnowmanSVG />
        </div>

        {/* Tuần lộc */}
        <div className="animate-bounce-gentle" style={{ animationDelay: '0.7s' }}>
          <ReindeerSVG />
        </div>
      </div>

      {/* Hộp quà */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-5 z-10">
        <div className="text-3xl animate-wiggle">🎁</div>
        <div className="text-4xl animate-wiggle" style={{ animationDelay: '0.5s' }}>🎁</div>
        <div className="text-3xl animate-wiggle" style={{ animationDelay: '1s' }}>🎁</div>
      </div>
    </div>
  )
}

/* ==================== SVG NHÂN VẬT ==================== */

const SantaSVG = () => (
  <svg width="90" height="110" viewBox="0 0 90 110" className="drop-shadow-md">
    {/* Thân */}
    <ellipse cx="45" cy="78" rx="28" ry="22" fill="#dc2626" />
    {/* Đầu */}
    <circle cx="45" cy="42" r="22" fill="#fde68a" />
    {/* Mũ */}
    <path d="M25 35 Q45 5 65 35" fill="#dc2626" />
    <circle cx="65" cy="32" r="7" fill="white" />
    {/* Viền mũ */}
    <rect x="24" y="33" width="42" height="8" rx="4" fill="white" />
    {/* Râu */}
    <ellipse cx="45" cy="55" rx="16" ry="12" fill="white" />
    {/* Mắt (chớp) */}
    <g className="animate-blink">
      <circle cx="37" cy="40" r="3" fill="#1f2937" />
      <circle cx="53" cy="40" r="3" fill="#1f2937" />
    </g>
    {/* Má hồng */}
    <circle cx="30" cy="48" r="4" fill="#fca5a5" opacity="0.7" />
    <circle cx="60" cy="48" r="4" fill="#fca5a5" opacity="0.7" />
    {/* Tay vẫy */}
    <g className="origin-[20px_70px] animate-wave">
      <ellipse cx="18" cy="70" rx="9" ry="6" fill="#fde68a" />
      <rect x="14" y="62" width="10" height="14" rx="4" fill="#dc2626" />
    </g>
    {/* Tay kia */}
    <ellipse cx="72" cy="72" rx="9" ry="6" fill="#fde68a" />
  </svg>
)

const SnowmanSVG = () => (
  <svg width="80" height="105" viewBox="0 0 80 105" className="drop-shadow-md">
    {/* Thân dưới */}
    <circle cx="40" cy="78" r="24" fill="#f1f5f9" />
    {/* Thân giữa */}
    <circle cx="40" cy="50" r="18" fill="#f8fafc" />
    {/* Đầu */}
    <circle cx="40" cy="26" r="15" fill="#f8fafc" />
    {/* Mũ */}
    <rect x="28" y="8" width="24" height="12" rx="2" fill="#dc2626" />
    <rect x="24" y="16" width="32" height="6" rx="2" fill="#dc2626" />
    <circle cx="52" cy="10" r="4" fill="white" />
    {/* Khăn */}
    <path d="M25 40 Q40 48 55 40" stroke="#ef4444" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M55 40 L62 55" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
    {/* Mắt chớp */}
    <g className="animate-blink">
      <circle cx="34" cy="24" r="2.5" fill="#1f2937" />
      <circle cx="46" cy="24" r="2.5" fill="#1f2937" />
    </g>
    {/* Cà rốt */}
    <path d="M40 28 L52 32 L40 34 Z" fill="#f97316" />
    {/* Nút áo */}
    <circle cx="40" cy="50" r="2.5" fill="#1f2937" />
    <circle cx="40" cy="60" r="2.5" fill="#1f2937" />
    {/* Tay */}
    <line x1="22" y1="50" x2="8" y2="42" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
    <line x1="58" y1="50" x2="72" y2="42" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
  </svg>
)

const ReindeerSVG = () => (
  <svg width="85" height="100" viewBox="0 0 85 100" className="drop-shadow-md">
    {/* Thân */}
    <ellipse cx="42" cy="68" rx="26" ry="20" fill="#b45309" />
    {/* Đầu */}
    <circle cx="42" cy="38" r="18" fill="#d97706" />
    {/* Tai */}
    <ellipse cx="28" cy="28" rx="6" ry="9" fill="#b45309" />
    <ellipse cx="56" cy="28" rx="6" ry="9" fill="#b45309" />
    {/* Gạc */}
    <path d="M30 18 Q22 5 18 12" stroke="#78350f" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M30 18 Q25 8 28 4" stroke="#78350f" strokeWidth="2.5" fill="none" />
    <path d="M54 18 Q62 5 66 12" stroke="#78350f" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M54 18 Q59 8 56 4" stroke="#78350f" strokeWidth="2.5" fill="none" />
    {/* Mắt chớp */}
    <g className="animate-blink">
      <circle cx="35" cy="36" r="3" fill="#1f2937" />
      <circle cx="49" cy="36" r="3" fill="#1f2937" />
      <circle cx="36" cy="35" r="1" fill="white" />
      <circle cx="50" cy="35" r="1" fill="white" />
    </g>
    {/* Mũi đỏ */}
    <circle cx="42" cy="44" r="4.5" fill="#ef4444" className="animate-pulse-soft" />
    {/* Chuông */}
    <circle cx="42" cy="58" r="5" fill="#fbbf24" />
  </svg>
)

export default ChristmasScene