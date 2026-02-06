'use client'

import { useMemo } from 'react'
import { useDogs } from '@/hooks/useDogs'
import { useTaskTemplates } from '@/hooks/useTaskTemplates'
import { useTaskLog } from '@/hooks/useTaskLog'
import { useFamilyMembers } from '@/hooks/useFamilyMembers'
import { useAvailability } from '@/hooks/useAvailability'
import { useCurrentMember } from '@/hooks/useCurrentMember'
import TaskCard from '@/components/TaskCard'
import AvailabilityBadge from '@/components/AvailabilityBadge'
import { Sparkles } from 'lucide-react'

const WEEKDAYS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag']

export default function DashboardPage() {
  const today = new Date().toISOString().split('T')[0]
  const dayName = WEEKDAYS[new Date().getDay()]

  const { dog } = useDogs()
  const { templates } = useTaskTemplates()
  const { entries, addEntry } = useTaskLog(today)
  const { members } = useFamilyMembers()
  const { availability } = useAvailability(today, today)
  const { currentMemberId } = useCurrentMember()

  const currentMember = members.find((m) => m.id === currentMemberId)

  const todayTemplates = useMemo(() => {
    const dayOfWeek = new Date().getDay()
    const dayNum = dayOfWeek === 0 ? 7 : dayOfWeek

    return templates.filter((t) => {
      if (t.recurrence === 'daily') return true
      if (t.recurrence === 'weekly' && t.recurrence_days?.includes(dayNum)) return true
      return false
    }).sort((a, b) => (a.time_of_day || '').localeCompare(b.time_of_day || ''))
  }, [templates])

  const completedTemplateIds = useMemo(() => {
    return new Set(entries.map((e) => e.template_id).filter(Boolean))
  }, [entries])

  const handleComplete = async (template: typeof templates[0]) => {
    if (!dog || !currentMemberId) return
    await addEntry({
      dog_id: dog.id,
      completed_by: currentMemberId,
      category: template.category,
      title: template.title,
      template_id: template.id,
      duration_minutes: template.duration_minutes || undefined,
    })
  }

  const completedCount = todayTemplates.filter((t) => completedTemplateIds.has(t.id)).length

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-faded-copper text-sm">
            Hallo {currentMember?.emoji} {currentMember?.name}!
          </p>
          <h1 className="text-2xl font-bold text-coffee-bean">
            Heute ist {dayName}
          </h1>
        </div>
        <div className="text-4xl">🐾</div>
      </div>

      {/* Dog Card */}
      {dog && (
        <div className="bg-white rounded-2xl p-4 card-shadow mb-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-soft-apricot flex items-center justify-center text-3xl">
            🐕
          </div>
          <div>
            <h2 className="text-xl font-bold text-dark-text">{dog.name}</h2>
            <p className="text-sm text-faded-copper">{dog.breed}</p>
          </div>
          {completedCount > 0 && (
            <div className="ml-auto flex items-center gap-1 bg-soft-apricot rounded-full px-3 py-1">
              <Sparkles size={14} className="text-light-caramel" />
              <span className="text-xs font-bold text-coffee-bean">
                {completedCount}/{todayTemplates.length}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Today's Tasks */}
      <div className="mb-6">
        <h2 className="text-lg font-bold text-dark-text mb-3 flex items-center gap-2">
          📋 Heutige Aufgaben
        </h2>
        <div className="space-y-3">
          {todayTemplates.map((template) => {
            const assignedMember = members.find((m) => m.id === template.assigned_member_id)
            const isCompleted = completedTemplateIds.has(template.id)

            return (
              <TaskCard
                key={template.id}
                template={template}
                assignedMember={assignedMember}
                isCompleted={isCompleted}
                onComplete={() => handleComplete(template)}
              />
            )
          })}

          {todayTemplates.length === 0 && (
            <div className="text-center py-8 text-faded-copper">
              <span className="text-4xl block mb-2">🎉</span>
              <p>Keine Aufgaben fuer heute!</p>
            </div>
          )}
        </div>
      </div>

      {/* Availability */}
      <div className="mb-6">
        <h2 className="text-lg font-bold text-dark-text mb-3 flex items-center gap-2">
          👥 Wer ist heute da?
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {members.map((member) => {
            const memberAvailability = availability.find(
              (a) => a.member_id === member.id && a.date === today
            )
            return (
              <AvailabilityBadge
                key={member.id}
                member={member}
                availability={memberAvailability}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
