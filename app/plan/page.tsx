'use client'

import { useState, useMemo } from 'react'
import WeekCalendar from '@/components/WeekCalendar'
import AvailabilityBadge from '@/components/AvailabilityBadge'
import { useFamilyMembers } from '@/hooks/useFamilyMembers'
import { useTaskTemplates } from '@/hooks/useTaskTemplates'
import { useTaskLog } from '@/hooks/useTaskLog'
import { useAvailability } from '@/hooks/useAvailability'
import { useCurrentMember } from '@/hooks/useCurrentMember'
import { CATEGORY_CONFIG } from '@/lib/database.types'
import { Check, MapPin, X } from 'lucide-react'

function getWeekRange() {
  const now = new Date()
  const day = now.getDay()
  const mondayOffset = day === 0 ? -6 : 1 - day
  const monday = new Date(now)
  monday.setDate(now.getDate() + mondayOffset)
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  return {
    from: monday.toISOString().split('T')[0],
    to: sunday.toISOString().split('T')[0],
  }
}

export default function PlanPage() {
  const today = new Date().toISOString().split('T')[0]
  const [selectedDate, setSelectedDate] = useState(today)
  const [showAwayModal, setShowAwayModal] = useState(false)
  const [awayNote, setAwayNote] = useState('')

  const weekRange = useMemo(() => getWeekRange(), [])
  const { members } = useFamilyMembers()
  const { templates } = useTaskTemplates()
  const { entries } = useTaskLog(selectedDate)
  const { availability, setMemberAvailability } = useAvailability(weekRange.from, weekRange.to)
  const { currentMemberId } = useCurrentMember()

  const dayTemplates = useMemo(() => {
    const date = new Date(selectedDate + 'T12:00:00')
    const dayOfWeek = date.getDay()
    const dayNum = dayOfWeek === 0 ? 7 : dayOfWeek

    return templates.filter((t) => {
      if (t.recurrence === 'daily') return true
      if (t.recurrence === 'weekly' && t.recurrence_days?.includes(dayNum)) return true
      return false
    }).sort((a, b) => (a.time_of_day || '').localeCompare(b.time_of_day || ''))
  }, [templates, selectedDate])

  const completedTemplateIds = useMemo(() => {
    return new Set(entries.map((e) => e.template_id).filter(Boolean))
  }, [entries])

  const dayAvailability = useMemo(() => {
    return availability.filter((a) => a.date === selectedDate)
  }, [availability, selectedDate])

  const handleSetAway = async () => {
    if (!currentMemberId) return
    await setMemberAvailability(currentMemberId, selectedDate, 'away', awayNote || undefined)
    setShowAwayModal(false)
    setAwayNote('')
  }

  const handleSetAvailable = async () => {
    if (!currentMemberId) return
    await setMemberAvailability(currentMemberId, selectedDate, 'available')
  }

  const currentMemberAvailability = dayAvailability.find((a) => a.member_id === currentMemberId)
  const isAway = currentMemberAvailability?.status === 'away'

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-coffee-bean mb-4">📅 Wochenplan</h1>

      <WeekCalendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />

      {/* Quick Away Button */}
      <div className="mt-4 mb-4">
        {isAway ? (
          <button
            onClick={handleSetAvailable}
            className="w-full bg-red-50 text-red-600 rounded-xl px-4 py-3 text-sm font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <MapPin size={16} />
            Ich bin weg am{' '}
            {new Date(selectedDate + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' })}
            {' '}&mdash; Tippen um zu aendern
          </button>
        ) : (
          <button
            onClick={() => setShowAwayModal(true)}
            className="w-full bg-soft-apricot text-coffee-bean rounded-xl px-4 py-3 text-sm font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <MapPin size={16} />
            Ich bin an diesem Tag nicht da
          </button>
        )}
      </div>

      {/* Availability */}
      <div className="mb-4">
        <h2 className="text-sm font-bold text-dark-text mb-2">Verfuegbarkeit</h2>
        <div className="grid grid-cols-2 gap-2">
          {members.map((member) => {
            const memberAvail = dayAvailability.find((a) => a.member_id === member.id)
            return (
              <AvailabilityBadge key={member.id} member={member} availability={memberAvail} />
            )
          })}
        </div>
      </div>

      {/* Day Tasks */}
      <div className="mb-6">
        <h2 className="text-sm font-bold text-dark-text mb-2">Aufgaben</h2>
        <div className="space-y-2">
          {dayTemplates.map((template) => {
            const assigned = members.find((m) => m.id === template.assigned_member_id)
            const completed = completedTemplateIds.has(template.id)
            const cat = CATEGORY_CONFIG[template.category] || CATEGORY_CONFIG.other

            return (
              <div
                key={template.id}
                className={`flex items-center gap-3 bg-white rounded-xl px-3 py-2.5 card-shadow ${
                  completed ? 'opacity-50' : ''
                }`}
              >
                <span className="text-lg">{cat.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold text-dark-text ${completed ? 'line-through' : ''}`}>
                    {template.title}
                  </p>
                  <p className="text-xs text-faded-copper">
                    {template.time_of_day?.slice(0, 5)}
                    {template.duration_minutes ? ` · ${template.duration_minutes} Min.` : ''}
                  </p>
                </div>
                {assigned && (
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ backgroundColor: assigned.color + '20', color: assigned.color }}
                  >
                    {assigned.emoji} {assigned.name}
                  </span>
                )}
                {completed && <Check size={16} className="text-green-500" />}
              </div>
            )
          })}

          {dayTemplates.length === 0 && (
            <p className="text-center text-faded-copper text-sm py-4">Keine Aufgaben fuer diesen Tag</p>
          )}
        </div>
      </div>

      {/* Away Modal */}
      {showAwayModal && (
        <div className="fixed inset-0 bg-black/30 flex items-end justify-center z-50 p-4" onClick={() => setShowAwayModal(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-dark-text text-lg">Abwesenheit eintragen</h3>
              <button onClick={() => setShowAwayModal(false)} className="p-1 text-faded-copper">
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-faded-copper mb-3">
              {new Date(selectedDate + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
            <input
              type="text"
              placeholder="Grund (optional)"
              value={awayNote}
              onChange={(e) => setAwayNote(e.target.value)}
              className="w-full border border-light-bronze rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-coffee-bean/30 mb-4"
            />
            <button
              onClick={handleSetAway}
              className="w-full bg-coffee-bean text-white rounded-xl px-4 py-3 font-semibold active:scale-[0.98] transition-transform"
            >
              Als abwesend eintragen
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
