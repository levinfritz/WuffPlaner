'use client'

import type { FamilyMember, Availability } from '@/lib/database.types'

interface AvailabilityBadgeProps {
  member: FamilyMember
  availability?: Availability
  compact?: boolean
}

const STATUS_CONFIG = {
  available: { label: 'Da', color: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
  away: { label: 'Weg', color: 'bg-red-100 text-red-600', dot: 'bg-red-500' },
  maybe: { label: 'Vielleicht', color: 'bg-yellow-100 text-yellow-700', dot: 'bg-yellow-500' },
}

export default function AvailabilityBadge({ member, availability, compact }: AvailabilityBadgeProps) {
  const status = availability?.status || 'available'
  const config = STATUS_CONFIG[status]

  if (compact) {
    return (
      <div className="flex items-center gap-1.5">
        <span className="text-lg">{member.emoji}</span>
        <span className={`w-2 h-2 rounded-full ${config.dot}`} />
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 card-shadow">
      <span className="text-2xl">{member.emoji}</span>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm text-dark-text">{member.name}</p>
        <div className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${config.dot}`} />
          <span className="text-xs text-faded-copper">{config.label}</span>
        </div>
      </div>
      {availability?.note && (
        <p className="text-[10px] text-faded-copper max-w-[100px] truncate">{availability.note}</p>
      )}
    </div>
  )
}
