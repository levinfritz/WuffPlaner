'use client'

import { useState } from 'react'
import { Check, Clock } from 'lucide-react'
import type { TaskTemplate, FamilyMember } from '@/lib/database.types'
import { CATEGORY_CONFIG } from '@/lib/database.types'

interface TaskCardProps {
  template: TaskTemplate
  assignedMember?: FamilyMember
  isCompleted: boolean
  onComplete: () => Promise<void>
}

export default function TaskCard({ template, assignedMember, isCompleted, onComplete }: TaskCardProps) {
  const [completing, setCompleting] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const category = CATEGORY_CONFIG[template.category] || CATEGORY_CONFIG.other

  const handleComplete = async () => {
    if (isCompleted || completing) return
    setCompleting(true)
    try {
      await onComplete()
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 800)
    } finally {
      setCompleting(false)
    }
  }

  return (
    <div
      className={`relative bg-white rounded-2xl p-4 card-shadow transition-all animate-fade-in ${
        isCompleted ? 'opacity-60' : 'hover:card-shadow-hover'
      }`}
    >
      {showConfetti && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {['🐾', '⭐', '🎉'].map((emoji, i) => (
            <span
              key={i}
              className="absolute text-2xl animate-confetti"
              style={{ animationDelay: `${i * 0.1}s`, left: `${30 + i * 20}%` }}
            >
              {emoji}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-start gap-3">
        <button
          onClick={handleComplete}
          disabled={isCompleted || completing}
          className={`mt-0.5 w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all ${
            isCompleted
              ? 'bg-green-100 text-green-600'
              : 'bg-soft-apricot text-coffee-bean hover:bg-light-caramel active:scale-90'
          }`}
        >
          {isCompleted ? <Check size={20} /> : <span className="text-lg">{category.emoji}</span>}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className={`font-semibold text-dark-text ${isCompleted ? 'line-through' : ''}`}>
              {template.title}
            </h3>
          </div>

          <div className="flex items-center gap-3 mt-1 text-sm text-faded-copper">
            {template.time_of_day && (
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {template.time_of_day.slice(0, 5)}
              </span>
            )}
            {template.duration_minutes && (
              <span>{template.duration_minutes} Min.</span>
            )}
          </div>
        </div>

        {assignedMember && (
          <div
            className="flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium shrink-0"
            style={{ backgroundColor: assignedMember.color + '20', color: assignedMember.color }}
          >
            <span>{assignedMember.emoji}</span>
            <span>{assignedMember.name}</span>
          </div>
        )}
      </div>
    </div>
  )
}
