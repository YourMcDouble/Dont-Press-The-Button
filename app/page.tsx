'use client'

import { useState } from 'react'

export default function Home() {
  const [isFlashbanged, setIsFlashbanged] = useState(false)

  const handlePress = () => {
    setIsFlashbanged(true)
    
    // Play ear ringing sound
    const audio = new Audio('/earringing.mp3')
    audio.volume = 0.7
    audio.play()

    // Reset after 3 seconds
    setTimeout(() => {
      setIsFlashbanged(false)
    }, 3000)
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 relative overflow-hidden">
      {/* Flashbang overlay */}
      <div
        className={`fixed inset-0 bg-white transition-opacity duration-100 pointer-events-none z-50 ${
          isFlashbanged ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Main content */}
      <div className="text-center z-10">
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 drop-shadow-lg animate-pulse">
          Don't Press The Button
        </h1>
        
        <p className="text-2xl text-gray-300 mb-12 max-w-2xl mx-auto px-4">
          We're warning you... seriously... don't do it.
        </p>

        <button
          onClick={handlePress}
          disabled={isFlashbanged}
          className="relative w-64 h-64 disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-95 active:translate-y-2"
          style={{ perspective: '1000px' }}
        >
          {/* Button base/shadow */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-800 to-black rounded-full transform translate-y-4" 
               style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.8)' }} />
          
          {/* Button housing */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-700 via-gray-800 to-gray-900 rounded-full" 
               style={{ boxShadow: 'inset 0 -8px 16px rgba(0,0,0,0.6), inset 0 8px 16px rgba(255,255,255,0.1)' }} />
          
          {/* Red button top */}
          <div className="absolute inset-6 bg-gradient-to-b from-red-400 via-red-500 to-red-700 rounded-full transform -translate-y-2 transition-transform active:translate-y-1"
               style={{ 
                 boxShadow: '0 8px 24px rgba(220, 38, 38, 0.6), inset 0 -4px 12px rgba(0,0,0,0.4), inset 0 4px 12px rgba(255,255,255,0.4)'
               }}>
            {/* Glossy highlight */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 w-32 h-16 bg-white rounded-full opacity-40 blur-xl" />
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-12 bg-white rounded-full opacity-60 blur-md" />
          </div>
        </button>

        <p className="text-sm text-gray-500 mt-8 italic">
          (You've been warned)
        </p>
      </div>

      {/* Animated background elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
      <div className="absolute top-0 right-10 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />
    </main>
  )
}
