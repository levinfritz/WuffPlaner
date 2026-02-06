'use client'

import { useState, useMemo, useEffect } from 'react'
import { useFamilyMembers } from '@/hooks/useFamilyMembers'
import { useTaskLog } from '@/hooks/useTaskLog'
import { useCurrentMember } from '@/hooks/useCurrentMember'
import StatsChart from '@/components/StatsChart'
import type { TaskLogEntry } from '@/lib/database.types'
import { Plus, LogOut, X, Settings } from 'lucide-react'

const EMOJI_OPTIONS = ['👨', '👩', '🧒', '👦', '👧', '🧑', '👴', '👵', '🦸', '🧙']
const COLOR_OPTIONS = ['#6f4e37', '#a67b5b', '#d99a6c', '#ecb176', '#c0392b', '#2980b9', '#27ae60', '#8e44ad']

export default function FamilyPage() {
  const { members, addMember, deleteMember } = useFamilyMembers()
  const { getWeekStats } = useTaskLog()
  const { currentMemberId, clearMember, selectMember } = useCurrentMember()
  const [weekStats, setWeekStats] = useState<TaskLogEntry[]>([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [newName, setNewName] = useState('')
  const [newEmoji, setNewEmoji] = useState('👤')
  const [newColor, setNewColor] = useState('#6f4e37')

  useEffect(() => {
    getWeekStats().then(setWeekStats)
  }, [getWeekStats])

  const memberStats = useMemo(() => {
    const stats: Record<string, { walks: number; feeds: number; total: number }> = {}
    for (const entry of weekStats) {
      if (!entry.completed_by) continue
      if (!stats[entry.completed_by]) stats[entry.completed_by] = { walks: 0, feeds: 0, total: 0 }
      stats[entry.completed_by].total++
      if (entry.category === 'walk') stats[entry.completed_by].walks++
      if (entry.category === 'feed') stats[entry.completed_by].feeds++
    }
    return stats
  }, [weekStats])

  const chartData = useMemo(() => {
    return members.map((m) => ({
      label: m.name,
      value: memberStats[m.id]?.total || 0,
      color: m.color,
      emoji: m.emoji,
    }))
  }, [members, memberStats])

  const handleAdd = async () => {
    if (!newName.trim()) return
    await addMember({ name: newName.trim(), emoji: newEmoji, color: newColor })
    setShowAddModal(false)
    setNewName('')
    setNewEmoji('👤')
    setNewColor('#6f4e37')
  }

  const currentMember = members.find((m) => m.id === currentMemberId)

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-coffee-bean">👨‍👩‍👧‍👦 Familie</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-coffee-bean text-white rounded-xl px-3 py-2 text-sm font-semibold flex items-center gap-1 active:scale-95 transition-transform"
        >
          <Plus size={16} />
          Hinzufuegen
        </button>
      </div>

      {/* Current User */}
      {currentMember && (
        <div className="bg-soft-apricot rounded-2xl p-4 mb-4 flex items-center gap-3">
          <span className="text-3xl">{currentMember.emoji}</span>
          <div className="flex-1">
            <p className="text-xs text-faded-copper">Eingeloggt als</p>
            <p className="font-bold text-dark-text">{currentMember.name}</p>
          </div>
          <button
            onClick={clearMember}
            className="text-xs text-coffee-bean font-semibold px-3 py-1.5 rounded-full bg-white flex items-center gap-1"
          >
            <LogOut size={12} />
            Wechseln
          </button>
        </div>
      )}

      {/* Weekly Stats */}
      {chartData.length > 0 && (
        <div className="mb-4">
          <StatsChart data={chartData} title="Alle Aktivitaeten diese Woche" />
        </div>
      )}

      {/* Member List */}
      <div className="space-y-3 mb-6">
        {members.map((member) => {
          const stats = memberStats[member.id]
          const isCurrent = member.id === currentMemberId

          return (
            <div
              key={member.id}
              className={`bg-white rounded-2xl p-4 card-shadow ${isCurrent ? 'ring-2 ring-coffee-bean/20' : ''}`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{ backgroundColor: member.color + '20' }}
                >
                  {member.emoji}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-dark-text">{member.name}</p>
                  <div className="flex gap-3 text-xs text-faded-copper mt-0.5">
                    <span>🦮 {stats?.walks || 0}x Gassi</span>
                    <span>🍖 {stats?.feeds || 0}x Gefuettert</span>
                    <span>📊 {stats?.total || 0} gesamt</span>
                  </div>
                </div>
                {!isCurrent && (
                  <button
                    onClick={() => selectMember(member.id)}
                    className="text-xs text-faded-copper px-2 py-1 rounded-lg hover:bg-soft-apricot transition-colors"
                  >
                    Wechseln
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Add Member Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/30 flex items-end justify-center z-50 p-4" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-dark-text text-lg">Neues Familienmitglied</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-faded-copper">
                <X size={20} />
              </button>
            </div>

            <input
              type="text"
              placeholder="Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full border border-light-bronze rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-coffee-bean/30 mb-4"
            />

            <p className="text-xs font-semibold text-dark-text mb-2">Emoji waehlen</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {EMOJI_OPTIONS.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => setNewEmoji(emoji)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all ${
                    newEmoji === emoji ? 'bg-coffee-bean scale-110' : 'bg-soft-apricot'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>

            <p className="text-xs font-semibold text-dark-text mb-2">Farbe waehlen</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {COLOR_OPTIONS.map((color) => (
                <button
                  key={color}
                  onClick={() => setNewColor(color)}
                  className={`w-8 h-8 rounded-full transition-all ${
                    newColor === color ? 'ring-2 ring-offset-2 ring-coffee-bean scale-110' : ''
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>

            <button
              onClick={handleAdd}
              disabled={!newName.trim()}
              className="w-full bg-coffee-bean text-white rounded-xl px-4 py-3 font-semibold disabled:opacity-50 active:scale-[0.98] transition-transform"
            >
              Hinzufuegen
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
