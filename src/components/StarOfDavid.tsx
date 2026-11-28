const StarOfDavid = () => {
  return (
    <div className="relative w-24 h-24 md:w-32 md:h-32 star-glow float">
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
        {/* Tam giác hướng lên */}
        <polygon
          points="50,5 90,75 10,75"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Tam giác hướng xuống */}
        <polygon
          points="50,95 90,25 10,25"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

export default StarOfDavid