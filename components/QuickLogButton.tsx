'use client'

import { useState } from 'react'

interface QuickLogButtonProps {
  emoji: string
  label: string
  onClick: () => Promise<void>
}

export default function QuickLogButton({ emoji, label, onClick }: QuickLogButtonProps) {
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const handleClick = async () => {
    if (loading || done) return
    setLoading(true)
    try {
      await onClick()
      setDone(true)
      setTimeout(() => setDone(false), 2000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl transition-all min-w-[80px] active:scale-95 ${
        done
          ? 'bg-green-100 text-green-700'
          : 'bg-white card-shadow hover:card-shadow-hover text-dark-text'
      }`}
    >
      <span className={`text-2xl ${loading ? 'animate-paw-bounce' : ''}`}>
        {done ? '✅' : emoji}
      </span>
      <span className="text-xs font-semibold">{done ? 'Erledigt!' : label}</span>
    </button>
  )
}
