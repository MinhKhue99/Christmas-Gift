import { useState } from 'react'

interface Snowflake {
  id: number
  left: string
  size: number
  duration: number
  delay: number
  opacity: number
}

// Tạo dữ liệu một lần duy nhất (ngoài component)
const createSnowflakes = (count: number): Snowflake[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 12 + 8,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.6 + 0.4,
  }))
}

const Snowfall = () => {
  // Lazy initializer → chỉ chạy 1 lần duy nhất khi mount
  const [snowflakes] = useState(() => createSnowflakes(60))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            fontSize: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            opacity: flake.opacity,
          }}
        >
          ❄
        </div>
      ))}
    </div>
  )
}

export default Snowfall