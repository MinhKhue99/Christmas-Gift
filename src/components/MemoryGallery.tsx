import { useEffect, useState } from "react"

const images = [
  {
    id: 1,
    url: '/src/public/images/thanh-huyen-1.jpg',
    caption: '',
  },
  {
    id: 2,
    url: '/src/public/images/thanh-huyen-2.jpg',
    caption: '',
  },
  {
    id: 3,
    url: '/src/public/images/thanh-huyen-3.jpeg',
    caption: '',
  },
  {
    id: 4,
    url: '/src/public/images/thanh-huyen-4.jpeg',
    caption: '',
  },
]

const MemoryGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  // Tự động chạy slideshow (tạm dừng khi hover hoặc đang mở lightbox)
  useEffect(() => {
    if (lightboxOpen || isPaused) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length)
    }, 4500)

    return () => clearInterval(timer)
  }, [lightboxOpen, isPaused, currentIndex]) // Thêm currentIndex để reset timer mỗi khi user bấm chuyển tay

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => setLightboxOpen(false)

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setLightboxIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  // Điều khiển bằng bàn phím khi mở Lightbox
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!lightboxOpen) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') nextImage()
      if (e.key === 'ArrowLeft') prevImage()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxOpen])

  return (
    <div className="w-full max-w-3xl mx-auto mt-14 px-4 select-none">

      {/* ===== CAROUSEL ===== */}
      <div
        className="relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Khung chứa ảnh chính */}
        <div
          className="relative mx-auto w-full max-w-md aspect-[4/3] cursor-pointer group"
          onClick={() => openLightbox(currentIndex)}
        >
          {/* Khung trang trí Giáng Sinh */}
          <div className="absolute -inset-3 rounded-2xl border-2 border-yellow-500/60 pointer-events-none z-20 transition-all duration-500 group-hover:border-yellow-400 group-hover:shadow-[0_0_25px_rgba(234,179,8,0.25)]">
            {/* Góc trang trí */}
            <div className="absolute -top-3 -left-3 text-2xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">🎄</div>
            <div className="absolute -top-3 -right-3 text-2xl transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">🎄</div>
            <div className="absolute -bottom-3 -left-3 text-2xl transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">🎁</div>
            <div className="absolute -bottom-3 -right-3 text-2xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">🎁</div>

            {/* Đèn nhỏ */}
            <div className="absolute top-1/2 -left-2 -translate-y-1/2 w-3 h-3 rounded-full bg-red-400 animate-pulse shadow-[0_0_8px_#f87171]" />
            <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-3 h-3 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_#4ade80]" />
          </div>

          {/* Container bo góc & chống tràn khi zoom */}
          <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl bg-black/40">
            {/* Render chồng các ảnh để tạo hiệu ứng Cross-fade + Ken Burns mượt mà */}
            {images.map((img, index) => {
              const isActive = index === currentIndex
              return (
                <img
                  key={img.id}
                  src={img.url}
                  alt={img.caption || `Kỷ niệm ${index + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out ${
                    isActive
                      ? 'opacity-100 scale-100 group-hover:scale-105 z-10'
                      : 'opacity-0 scale-110 pointer-events-none z-0'
                  }`}
                />
              )
            })}

            {/* Biểu tượng kính lúp nhẹ khi hover */}
            <div className="absolute top-3 right-3 z-20 bg-black/40 backdrop-blur-md text-white/90 text-xs px-2.5 py-1 rounded-full opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              🔍 Phóng to
            </div>

            {/* Caption */}
            {images[currentIndex].caption && (
              <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-8 transition-opacity duration-500">
                <p className="text-white text-center text-sm md:text-base font-medium drop-shadow">
                  {images[currentIndex].caption}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Nút prev / next */}
        <button
          onClick={() => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)}
          aria-label="Ảnh trước"
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-6 z-30 w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white hover:bg-white/35 hover:scale-110 active:scale-90 transition-all duration-300 flex items-center justify-center text-xl shadow-lg"
        >
          ‹
        </button>
        <button
          onClick={() => setCurrentIndex((prev) => (prev + 1) % images.length)}
          aria-label="Ảnh tiếp theo"
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-6 z-30 w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white hover:bg-white/35 hover:scale-110 active:scale-90 transition-all duration-300 flex items-center justify-center text-xl shadow-lg"
        >
          ›
        </button>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Chuyển đến ảnh ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-500 ease-out ${
                index === currentIndex
                  ? 'bg-yellow-400 w-7 shadow-[0_0_10px_rgba(250,204,21,0.6)]'
                  : 'bg-white/35 w-2.5 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* ===== THUMBNAILS ===== */}
      <div className="flex justify-center gap-3.5 mt-6 flex-wrap">
        {images.map((img, index) => {
          const isSelected = index === currentIndex
          return (
            <button
              key={img.id}
              onClick={() => setCurrentIndex(index)}
              onDoubleClick={() => openLightbox(index)}
              className={`relative w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ease-out active:scale-95 ${
                isSelected
                  ? 'border-yellow-400 scale-105 -translate-y-1 shadow-lg shadow-yellow-500/30 opacity-100'
                  : 'border-white/20 opacity-60 hover:opacity-100 hover:border-yellow-400/60 hover:-translate-y-0.5'
              }`}
            >
              <img
                src={img.url}
                alt={img.caption}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </button>
          )
        })}
      </div>

      {/* ===== LIGHTBOX (Luôn render để có hiệu ứng Fade-in / Fade-out mượt mà) ===== */}
      <div
        className={`fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 transition-all duration-300 ease-out ${
          lightboxOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeLightbox}
      >
        {/* Nút đóng */}
        <button
          onClick={closeLightbox}
          aria-label="Đóng"
          className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 hover:rotate-90 active:scale-90 text-white text-2xl flex items-center justify-center transition-all duration-300 z-20"
        >
          ×
        </button>

        {/* Nút prev */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            prevImage()
          }}
          aria-label="Ảnh trước"
          className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 hover:scale-110 active:scale-90 text-white text-3xl flex items-center justify-center transition-all duration-300 z-20"
        >
          ‹
        </button>

        {/* Nút next */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            nextImage()
          }}
          aria-label="Ảnh tiếp theo"
          className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 hover:scale-110 active:scale-90 text-white text-3xl flex items-center justify-center transition-all duration-300 z-20"
        >
          ›
        </button>

        {/* Ảnh phóng to với hiệu ứng Scale-up */}
        <div
          className={`relative max-w-4xl max-h-[85vh] w-full flex flex-col items-center transition-all duration-500 ease-out ${
            lightboxOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative inline-block">
            {/* Khung trang trí */}
            <div className="absolute -inset-3 md:-inset-4 border border-yellow-500/40 rounded-xl pointer-events-none">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-3xl animate-bounce">⭐</div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-2xl">🎄</div>
            </div>

            {/* Key={lightboxIndex} kích hoạt hiệu ứng mượt mỗi khi chuyển ảnh trong Lightbox */}
            <img
              key={lightboxIndex}
              src={images[lightboxIndex].url}
              alt={images[lightboxIndex].caption}
              className="max-w-full max-h-[78vh] object-contain rounded-lg shadow-2xl transition-opacity duration-500"
            />
          </div>

          {images[lightboxIndex].caption && (
            <p className="text-center text-white/95 mt-5 text-base md:text-lg font-medium">
              {images[lightboxIndex].caption}
            </p>
          )}

          {/* Bộ đếm số trang ảnh */}
          <span className="mt-3 text-xs text-white/50 tracking-widest">
            {lightboxIndex + 1} / {images.length}
          </span>
        </div>
      </div>
    </div>
  )
}

export default MemoryGallery