import React, { useState, useEffect } from 'react'

export function RobotAnimation() {
  const [isHovered, setIsHovered] = useState(false)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    console.log('RobotAnimation mounted')
  }, [])

  const handleImageError = () => {
    console.error('Failed to load Animation1.gif')
    setImageError(true)
  }

  const handleImageLoad = () => {
    console.log('Animation1.gif loaded successfully')
  }

  if (imageError) {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="text-white text-center">
          <p>Robot animation failed to load</p>
          <p className="text-sm text-gray-400">Path: /Animation1.gif</p>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="relative w-full h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Glow */}
      <div className={`absolute inset-0 bg-gradient-to-r from-[#6366f1]/10 to-[#a855f7]/10 rounded-3xl blur-3xl transition-all duration-700 ease-in-out ${
        isHovered ? "opacity-50 scale-105" : "opacity-20 scale-100"
      }`}>
      </div>

      {/* Robot Animation Container */}
      <div className={`relative z-10 w-full h-full transform transition-all duration-500 ${
        isHovered ? "scale-105 rotate-2" : "scale-100"
      }`} style={{ 
        perspective: '1000px',
        transformStyle: 'preserve-3d'
      }}>
        <img
          src="/Animation1.gif"
          alt="Developer Robot Animation"
          className="w-full h-full object-contain"
          onError={handleImageError}
          onLoad={handleImageLoad}
          style={{
            filter: isHovered ? 'brightness(1.1) drop-shadow(0 0 20px rgba(99, 102, 241, 0.5))' : 'brightness(1)',
            transition: 'all 0.5s ease'
          }}
        />
      </div>

      {/* Ambient Glow */}
      <div className={`absolute inset-0 pointer-events-none transition-all duration-700 ${
        isHovered ? "opacity-50" : "opacity-20"
      }`}>
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-br from-indigo-500/10 to-purple-500/10 blur-3xl animate-[pulse_6s_cubic-bezier(0.4,0,0.6,1)_infinite] transition-all duration-700 ${
          isHovered ? "scale-110" : "scale-100"
        }`}>
        </div>
      </div>
    </div>
  )
}
