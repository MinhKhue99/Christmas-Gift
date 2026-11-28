import { useState } from 'react';

const ChristmasTree = () => {
  const [openedGifts, setOpenedGifts] = useState<number[]>([]);
  const [showHeart, setShowHeart] = useState(false);

 const giftsData = [
    { id: 0, text: "Tình Cờ 💫", targetX: 160, targetY: -20 },
    { id: 1, text: "Khó Quên 💫", targetX: 240, targetY: -20 },
    { id: 2, text: "Lỡ Thích 🌸", targetX: 130, targetY: 15 },
    { id: 3, text: "Hơi Ấm 🔥", targetX: 270, targetY: 15 },
  ];

  const handleGiftClick = (id: number) => {
    if (!openedGifts.includes(id) && !showHeart) {
      const nextOpened = [...openedGifts, id];
      setOpenedGifts(nextOpened);

      if (nextOpened.length === 4) {
        setTimeout(() => {
          setShowHeart(true);
        }, 2000);
      }
    }
  };

  const isAllOpened = openedGifts.length === 4;

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      <svg
        viewBox="0 0 400 450"
        className="w-72 md:w-96 h-auto drop-shadow-xl overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <style>
            {`
              @keyframes heartbeat {
                0%, 100% { transform: scale(1); }
                15% { transform: scale(1.12); }
                30% { transform: scale(1); }
                45% { transform: scale(1.08); }
                60% { transform: scale(1); }
              }
              .heart-beat-anim {
                animation: heartbeat 1.5s infinite ease-in-out;
                transform-origin: 200px 18px;
              }
            `}
          </style>
        </defs>

        {/* ================= THÂN CÂY ================= */}
        <path
          d="M 168 330 L 232 330 L 238 402 L 162 402 Z"
          fill="#855828"
          stroke="#141414"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M 188 345 L 188 370 M 212 340 L 212 365"
          stroke="#5e3c19"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* ================= TÁN CÂY THÔNG ================= */}
        <path
          d="M 200 58 
             C 225 85, 250 105, 268 118 
             C 278 125, 272 136, 255 135 
             C 275 155, 290 168, 302 178 
             C 312 186, 304 198, 285 196 
             C 305 215, 320 228, 332 238 
             C 342 246, 334 258, 315 256 
             C 335 275, 352 288, 365 298 
             C 375 306, 365 320, 342 315 
             C 335 328, 315 332, 302 325 
             C 290 340, 265 342, 252 332 
             C 235 345, 212 345, 200 335 
             C 188 345, 165 345, 148 332 
             C 135 342, 110 340, 98 325 
             C 85 332, 65 328, 58 315 
             C 35 320, 25 306, 35 298 
             C 48 288, 65 275, 85 256 
             C 66 258, 58 246, 68 238 
             C 80 228, 95 215, 115 196 
             C 96 198, 88 186, 98 178 
             C 110 168, 125 155, 145 135 
             C 128 136, 122 125, 132 118 
             C 150 105, 175 85, 200 58 Z"
          fill="#418e3b"
          stroke="#141414"
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* Vân lá nhỏ */}
        <g stroke="#2c6927" strokeWidth="4" fill="none" strokeLinecap="round">
          <path d="M 185 170 Q 195 180 205 170 Q 215 180 225 170" />
          <path d="M 135 235 Q 145 245 155 235 Q 165 245 175 235" />
          <path d="M 245 225 Q 255 235 265 225 Q 275 235 285 225" />
          <path d="M 155 285 Q 165 295 175 285" />
        </g>

        {/* ================= DẢI RUY BĂNG ĐỎ ================= */}
        <path
          d="M 116 164 Q 195 205 284 182 L 296 198 Q 195 225 106 180 Z"
          fill="#e63926"
          stroke="#141414"
          strokeWidth="5.5"
          strokeLinejoin="round"
        />
        <path
          d="M 75 264 Q 200 315 325 274 L 336 290 Q 200 336 66 280 Z"
          fill="#e63926"
          stroke="#141414"
          strokeWidth="5.5"
          strokeLinejoin="round"
        />

        {/* ================= KẸO GẬY ================= */}
        <g transform="translate(260, 185) rotate(-14)">
          <path
            d="M 0 32 L 0 15 A 14 14 0 0 1 28 15 L 28 72 A 6 6 0 0 1 16 72 L 16 15 A 2 2 0 0 0 12 15 L 12 32 A 6 6 0 0 1 0 32 Z"
            fill="#ffffff"
            stroke="#141414"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M 1 22 L 11 18 M 3 10 L 12 13 M 14 3 L 18 13 M 26 9 L 17 15 M 16 28 L 28 24 M 16 42 L 28 38 M 16 56 L 28 52 M 16 68 L 27 65"
            stroke="#e63926"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>

        <g transform="translate(115, 265) rotate(22)">
          <path
            d="M 0 30 L 0 14 A 13 13 0 0 1 26 14 L 26 62 A 5.5 5.5 0 0 1 15 62 L 15 14 A 2 2 0 0 0 11 14 L 11 30 A 5.5 5.5 0 0 1 0 30 Z"
            fill="#ffffff"
            stroke="#141414"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M 1 20 L 10 16 M 3 9 L 11 12 M 13 3 L 17 12 M 24 9 L 16 14 M 15 26 L 26 22 M 15 39 L 26 35 M 15 52 L 26 48"
            stroke="#e63926"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>

        {/* ================= QUẢ CHÂU CƯỜI ================= */}
        <g className="star-twinkle" style={{ animationDelay: '0.2s' }}>
          <rect x="152" y="96" width="12" height="10" rx="3" fill="#4f5d6b" stroke="#141414" strokeWidth="4.5" />
          <circle cx="158" cy="128" r="24" fill="#4cb5e6" stroke="#141414" strokeWidth="5.5" />
          <path d="M 143 118 A 14 14 0 0 1 155 110" stroke="#8ce0ff" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="149" cy="127" r="3" fill="#141414" />
          <circle cx="167" cy="127" r="3" fill="#141414" />
          <path d="M 154 133 Q 158 138 162 133" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>

        <g className="star-twinkle" style={{ animationDelay: '0.6s' }}>
          <g transform="rotate(-15, 232, 138)">
            <rect x="226" y="102" width="13" height="12" rx="3" fill="#4f5d6b" stroke="#141414" strokeWidth="4.5" />
            <circle cx="232" cy="138" r="27" fill="#e63926" stroke="#141414" strokeWidth="5.5" />
            <path d="M 215 126 A 16 16 0 0 1 228 118" stroke="#ff7a6b" strokeWidth="4" strokeLinecap="round" fill="none" />
            <circle cx="222" cy="137" r="3.2" fill="#141414" />
            <circle cx="242" cy="137" r="3.2" fill="#141414" />
            <path d="M 227 143 Q 232 149 237 143" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        </g>

        <g className="star-twinkle" style={{ animationDelay: '1s' }}>
          <rect x="118" y="182" width="12" height="10" rx="3" fill="#4f5d6b" stroke="#141414" strokeWidth="4.5" />
          <circle cx="124" cy="215" r="25" fill="#f7c825" stroke="#141414" strokeWidth="5.5" />
          <path d="M 108 204 A 15 15 0 0 1 120 196" stroke="#ffe785" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="115" cy="214" r="3" fill="#141414" />
          <circle cx="133" cy="214" r="3" fill="#141414" />
          <path d="M 119 220 Q 124 226 129 220" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>

        <g className="star-twinkle" style={{ animationDelay: '1.4s' }}>
          <rect x="195" y="216" width="14" height="12" rx="3" fill="#4f5d6b" stroke="#141414" strokeWidth="4.5" />
          <circle cx="202" cy="255" r="29" fill="#4cb5e6" stroke="#141414" strokeWidth="5.5" />
          <path d="M 183 243 A 18 18 0 0 1 198 233" stroke="#8ce0ff" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <circle cx="192" cy="254" r="3.5" fill="#141414" />
          <circle cx="212" cy="254" r="3.5" fill="#141414" />
          <path d="M 197 261 Q 202 267 207 261" stroke="#141414" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>

        {/* ================= NGÔI SAO HOẶC TRÁI TIM ĐƯỢC THU NHỎ & ĐẶT GỌN GÀNG TRÊN ĐỈNH ================= */}
        {!showHeart ? (
          <g className="star-twinkle star-glow">
            <path
              d="M 200 10 C 205 10, 211 26, 214 29 C 218 32, 236 32, 238 37 C 240 42, 226 53, 225 57 C 224 61, 230 78, 225 81 C 220 84, 205 74, 200 74 C 195 74, 180 84, 175 81 C 170 78, 176 61, 175 57 C 174 53, 160 42, 162 37 C 164 32, 182 32, 186 29 C 189 26, 195 10, 200 10 Z"
              fill="#f7c825"
              stroke="#141414"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            <circle cx="190" cy="46" r="3.2" fill="#141414" />
            <circle cx="210" cy="46" r="3.2" fill="#141414" />
            <path d="M 195 52 Q 200 58 205 52" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        ) : (
          /* TRÁI TIM NẰM GỌN TRÊN ĐỈNH THAY THẾ NGÔI SAO (ĐÃ THU NHỎ & ĐẨY LÊN CAO) */
          <g className="heart-beat-anim" transform="translate(200, 18) scale(0.38) translate(-200, -18)">
            {/* Móc treo kim loại */}
            <rect x="194" y="-12" width="12" height="12" rx="3" fill="#4f5d6b" stroke="#141414" strokeWidth="4.5" />
            
            {/* Thân trái tim */}
            <path
              d="M 200 28 
                 C 200 12, 260 -26, 295 4 
                 C 325 30, 310 75, 200 115 
                 C 90 75, 75 30, 105 4 
                 C 140 -26, 200 12, 200 28 Z"
              fill="#ff4d6d"
              stroke="#141414"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />

            {/* Ánh sáng bóng (Highlight) */}
            <path
              d="M 125 18 A 24 24 0 0 1 155 4"
              stroke="#ffb3c1"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Khuôn mặt cười dễ thương */}
            <circle cx="172" cy="42" r="4.5" fill="#141414" />
            <circle cx="228" cy="42" r="4.5" fill="#141414" />
            <path
              d="M 191 56 Q 200 65 209 56"
              stroke="#141414"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}

        {/* ================= 4 HỘP QUÀ BÊN DƯỚI ================= */}
        
        {/* Hộp 1: Vàng cam */}
        <g 
          className={`cursor-pointer transition-transform hover:scale-105 active:scale-95 origin-center ${openedGifts.includes(0) ? 'opacity-50 grayscale-[30%]' : ''}`}
          onClick={() => handleGiftClick(0)}
        >
          <g transform="translate(46, 330)">
            <path d="M 38 14 C 20 -4, 8 4, 14 14 Z M 46 14 C 64 -4, 76 4, 70 14 Z" fill="#f28c28" stroke="#141414" strokeWidth="5" strokeLinejoin="round" />
            <rect x="6" y="26" width="72" height="54" rx="4" fill="#f7c825" stroke="#141414" strokeWidth="5.5" />
            <rect x="36" y="26" width="12" height="54" fill="#f28c28" stroke="#141414" strokeWidth="4.5" />
            <rect x="2" y="14" width="80" height="14" rx="4" fill="#f7c825" stroke="#141414" strokeWidth="5.5" />
            <rect x="36" y="14" width="12" height="14" fill="#f28c28" stroke="#141414" strokeWidth="4.5" />
            <ellipse cx="26" cy="54" rx="3" ry="4.5" fill="#141414" />
            <ellipse cx="58" cy="54" rx="3" ry="4.5" fill="#141414" />
            <path d="M 38 56 Q 42 62 46 56" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        </g>

        {/* Hộp 2: Đỏ nhỏ */}
        <g 
          className={`cursor-pointer transition-transform hover:scale-105 active:scale-95 origin-center ${openedGifts.includes(1) ? 'opacity-50 grayscale-[30%]' : ''}`}
          onClick={() => handleGiftClick(1)}
        >
          <g transform="translate(132, 348)">
            <path d="M 28 12 C 14 -3, 4 4, 10 12 Z M 36 12 C 50 -3, 60 4, 54 12 Z" fill="#f28c28" stroke="#141414" strokeWidth="5" strokeLinejoin="round" />
            <rect x="4" y="22" width="56" height="40" rx="4" fill="#e63926" stroke="#141414" strokeWidth="5.5" />
            <rect x="27" y="22" width="10" height="40" fill="#f7c825" stroke="#141414" strokeWidth="4.5" />
            <rect x="0" y="12" width="64" height="12" rx="3" fill="#e63926" stroke="#141414" strokeWidth="5.5" />
            <rect x="27" y="12" width="10" height="12" fill="#f7c825" stroke="#141414" strokeWidth="4.5" />
            <circle cx="18" cy="44" r="3" fill="#141414" />
            <circle cx="46" cy="44" r="3" fill="#141414" />
            <path d="M 28 47 Q 32 52 36 47" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        </g>

        {/* Hộp 3: Xanh ngọc */}
        <g 
          className={`cursor-pointer transition-transform hover:scale-105 active:scale-95 origin-center ${openedGifts.includes(2) ? 'opacity-50 grayscale-[30%]' : ''}`}
          onClick={() => handleGiftClick(2)}
        >
          <g transform="translate(206, 336)">
            <path d="M 30 12 C 16 -3, 6 4, 12 12 Z M 38 12 C 52 -3, 62 4, 56 12 Z" fill="#e63926" stroke="#141414" strokeWidth="5" strokeLinejoin="round" />
            <rect x="4" y="24" width="60" height="48" rx="4" fill="#3da4c9" stroke="#141414" strokeWidth="5.5" />
            <rect x="29" y="24" width="10" height="48" fill="#e63926" stroke="#141414" strokeWidth="4.5" />
            <rect x="0" y="12" width="68" height="13" rx="3" fill="#3da4c9" stroke="#141414" strokeWidth="5.5" />
            <rect x="29" y="12" width="10" height="13" fill="#e63926" stroke="#141414" strokeWidth="4.5" />
            <ellipse cx="20" cy="48" rx="2.8" ry="4" fill="#141414" />
            <ellipse cx="48" cy="48" rx="2.8" ry="4" fill="#141414" />
            <path d="M 30 51 Q 34 56 38 51" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        </g>

        {/* Hộp 4: Xanh dương đậm */}
        <g 
          className={`cursor-pointer transition-transform hover:scale-105 active:scale-95 origin-center ${openedGifts.includes(3) ? 'opacity-50 grayscale-[30%]' : ''}`}
          onClick={() => handleGiftClick(3)}
        >
          <g transform="translate(274, 316)">
            <path d="M 38 14 C 20 -5, 8 4, 14 14 Z M 46 14 C 64 -5, 76 4, 70 14 Z" fill="#e63926" stroke="#141414" strokeWidth="5" strokeLinejoin="round" />
            <rect x="6" y="28" width="72" height="62" rx="4" fill="#3982b8" stroke="#141414" strokeWidth="5.5" />
            <rect x="36" y="28" width="12" height="62" fill="#e63926" stroke="#141414" strokeWidth="4.5" />
            <rect x="2" y="14" width="80" height="15" rx="4" fill="#3982b8" stroke="#141414" strokeWidth="5.5" />
            <rect x="36" y="14" width="12" height="15" fill="#e63926" stroke="#141414" strokeWidth="4.5" />
            <ellipse cx="26" cy="60" rx="3" ry="4.5" fill="#141414" />
            <ellipse cx="58" cy="60" rx="3" ry="4.5" fill="#141414" />
            <path d="M 38 63 Q 42 69 46 63" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        </g>

        {/* ================= CÁC CHỮ BAY LÊN KHI MỞ QUÀ ================= */}
        {!showHeart && giftsData.map((gift) => {
          const isOpened = openedGifts.includes(gift.id);
          if (!isOpened) return null;

          return (
            <g
              key={gift.id}
              transform={`translate(${gift.targetX}, ${gift.targetY})`}
              className="transition-all duration-700 ease-out"
            >
              <rect
                x="-42"
                y="-14"
                width="84"
                height="24"
                rx="12"
                fill="rgba(0, 0, 0, 0.75)"
                stroke="#ff4d6d"
                strokeWidth="2"
              />
              <text
                x="0"
                y="3"
                fill="#ffffff"
                fontSize="11"
                fontWeight="bold"
                textAnchor="middle"
                fontFamily="sans-serif"
              >
                {gift.text}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Dòng chữ hướng dẫn nhỏ bên dưới */}
      <p className="text-xs text-yellow-300/80 mt-2 font-medium tracking-wide">
        {openedGifts.length === 0 && "🎁 Bấm vào các hộp quà để mở lời chúc!"}
        {openedGifts.length > 0 && openedGifts.length < 4 && `✨ Đã mở ${openedGifts.length}/4 hộp quà...`}
        {isAllOpened && !showHeart && "⏳ Lời chúc cuối cùng đang hòa quyện..."}
        {showHeart && "✨ Có một trái tim vừa được thắp sáng... hơi ấm một chút ✨"}
      </p>
    </div>
  );
};

export default ChristmasTree;