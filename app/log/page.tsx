'use client'

import { useState, useMemo, useEffect } from 'react'
import { useTaskLog } from '@/hooks/useTaskLog'
import { useFamilyMembers } from '@/hooks/useFamilyMembers'
import { useDogs } from '@/hooks/useDogs'
import { useCurrentMember } from '@/hooks/useCurrentMember'
import QuickLogButton from '@/components/QuickLogButton'
import StatsChart from '@/components/StatsChart'
import { CATEGORY_CONFIG } from '@/lib/database.types'
import type { TaskLogEntry } from '@/lib/database.types'
import { Filter } from 'lucide-react'

export default function LogPage() {
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
  const [weekStats, setWeekStats] = useState<TaskLogEntry[]>([])
  const { entries, addEntry, getWeekStats } = useTaskLog()
  const { members } = useFamilyMembers()
  const { dog } = useDogs()
  const { currentMemberId } = useCurrentMember()

  useEffect(() => {
    getWeekStats().then(setWeekStats)
  }, [getWeekStats, entries])

  const filteredEntries = useMemo(() => {
    if (!categoryFilter) return entries
    return entries.filter((e) => e.category === categoryFilter)
  }, [entries, categoryFilter])

  const memberStats = useMemo(() => {
    const walkCounts: Record<string, number> = {}
    for (const entry of weekStats) {
      if (entry.category === 'walk' && entry.completed_by) {
        walkCounts[entry.completed_by] = (walkCounts[entry.completed_by] || 0) + 1
      }
    }

    return members.map((m) => ({
      label: m.name,
      value: walkCounts[m.id] || 0,
      color: m.color,
      emoji: m.emoji,
    }))
  }, [weekStats, members])

  const handleQuickLog = async (category: string, title: string) => {
    if (!dog || !currentMemberId) return
    await addEntry({
      dog_id: dog.id,
      completed_by: currentMemberId,
      category,
      title,
    })
  }

  const getMember = (id: string | null) => members.find((m) => m.id === id)

  const formatTime = (timeStr: string | null) => {
    if (!timeStr) return ''
    const date = new Date(timeStr)
    return date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
  }

  const formatDate = (dateStr: string) => {
    const today = new Date().toISOString().split('T')[0]
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

    if (dateStr === today) return 'Heute'
    if (dateStr === yesterday) return 'Gestern'
    const date = new Date(dateStr + 'T12:00:00')
    return date.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' })
  }

  const groupedEntries = useMemo(() => {
    const groups: Record<string, typeof filteredEntries> = {}
    for (const entry of filteredEntries) {
      if (!groups[entry.date]) groups[entry.date] = []
      groups[entry.date].push(entry)
    }
    return Object.entries(groups).sort(([a], [b]) => b.localeCompare(a))
  }, [filteredEntries])

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-coffee-bean mb-4">🐾 Aktivitaeten</h1>

      {/* Quick Log Buttons */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
        <QuickLogButton emoji="🦮" label="Gassi" onClick={() => handleQuickLog('walk', 'Gassi gegangen')} />
        <QuickLogButton emoji="🍖" label="Gefuettert" onClick={() => handleQuickLog('feed', 'Gefuettert')} />
        <QuickLogButton emoji="💊" label="Medikament" onClick={() => handleQuickLog('medication', 'Medikament gegeben')} />
        <QuickLogButton emoji="✂️" label="Pflege" onClick={() => handleQuickLog('grooming', 'Gepflegt')} />
      </div>

      {/* Stats */}
      {memberStats.length > 0 && (
        <div className="mb-4">
          <StatsChart data={memberStats} title="Gassi-Gaenge diese Woche" />
        </div>
      )}

      {/* Filter */}
      <div className="flex items-center gap-2 mb-3 overflow-x-auto scrollbar-hide">
        <Filter size={14} className="text-faded-copper shrink-0" />
        <button
          onClick={() => setCategoryFilter(null)}
          className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors shrink-0 ${
            !categoryFilter ? 'bg-coffee-bean text-white' : 'bg-white text-faded-copper card-shadow'
          }`}
        >
          Alle
        </button>
        {Object.entries(CATEGORY_CONFIG).map(([key, config]) => (
          <button
            key={key}
            onClick={() => setCategoryFilter(categoryFilter === key ? null : key)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors shrink-0 ${
              categoryFilter === key ? 'bg-coffee-bean text-white' : 'bg-white text-faded-copper card-shadow'
            }`}
          >
            {config.emoji} {config.label}
          </button>
        ))}
      </div>

      {/* Log Feed */}
      <div className="space-y-4 mb-6">
        {groupedEntries.map(([date, dateEntries]) => (
          <div key={date}>
            <h3 className="text-xs font-bold text-faded-copper uppercase tracking-wide mb-2">
              {formatDate(date)}
            </h3>
            <div className="space-y-2">
              {dateEntries.map((entry) => {
                const member = getMember(entry.completed_by)
                const cat = CATEGORY_CONFIG[entry.category] || CATEGORY_CONFIG.other

                return (
                  <div key={entry.id} className="flex items-center gap-3 bg-white rounded-xl px-3 py-2.5 card-shadow animate-fade-in">
                    <span className="text-lg">{cat.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-dark-text">{entry.title}</p>
                      <div className="flex items-center gap-2 text-xs text-faded-copper">
                        <span>{formatTime(entry.time_completed)}</span>
                        {entry.duration_minutes && <span>· {entry.duration_minutes} Min.</span>}
                        {entry.notes && <span>· {entry.notes}</span>}
                      </div>
                    </div>
                    {member && (
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-medium shrink-0"
                        style={{ backgroundColor: member.color + '20', color: member.color }}
                      >
                        {member.emoji}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        {groupedEntries.length === 0 && (
          <div className="text-center py-12 text-faded-copper">
            <span className="text-4xl block mb-2">📝</span>
            <p>Noch keine Eintraege</p>
            <p className="text-sm mt-1">Nutze die Buttons oben fuer einen Schnell-Eintrag</p>
          </div>
        )}
      </div>
    </div>
  )
}
