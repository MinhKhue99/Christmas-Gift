import { useState } from 'react'

interface ImageItem {
  id: string
  url: string
}

const ImageUploader = () => {
  const [images, setImages] = useState<ImageItem[]>([])

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    Array.from(files).forEach((file) => {
      const url = URL.createObjectURL(file)
      setImages((prev) => [...prev, { id: crypto.randomUUID(), url }])
    })
  }

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id))
  }

  return (
    <div className="w-full max-w-4xl mx-auto mt-10">
      <div className="flex flex-col items-center gap-4">
        <label className="cursor-pointer bg-gradient-to-r from-red-600 to-green-600 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:scale-105 transition-transform">
          📷 Thêm ảnh kỷ niệm
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleUpload}
            className="hidden"
          />
        </label>

        {images.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4 w-full px-4">
            {images.map((img) => (
              <div key={img.id} className="relative group">
                <img
                  src={img.url}
                  alt="Kỷ niệm"
                  className="w-full h-40 object-cover rounded-xl shadow-lg border-2 border-yellow-400/50"
                />
                <button
                  onClick={() => removeImage(img.id)}
                  className="absolute top-2 right-2 bg-red-600 text-white w-7 h-7 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ImageUploader