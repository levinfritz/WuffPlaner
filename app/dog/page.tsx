'use client'

import { useState } from 'react'
import { useDogs } from '@/hooks/useDogs'
import { useMedications } from '@/hooks/useMedications'
import { useAppointments } from '@/hooks/useAppointments'
import { Calendar, Pill, Weight, AlertTriangle, FileText, X } from 'lucide-react'

export default function DogPage() {
  const { dog, updateDog } = useDogs()
  const { medications } = useMedications(dog?.id)
  const { appointments } = useAppointments(dog?.id)
  const [editing, setEditing] = useState(false)
  const [editNotes, setEditNotes] = useState('')

  if (!dog) {
    return (
      <div className="px-4 pt-6 max-w-lg mx-auto text-center py-20">
        <span className="text-5xl block mb-4">🐕</span>
        <p className="text-faded-copper">Kein Hund angelegt</p>
      </div>
    )
  }

  const age = dog.birth_date
    ? (() => {
        const birth = new Date(dog.birth_date)
        const now = new Date()
        const years = now.getFullYear() - birth.getFullYear()
        const months = now.getMonth() - birth.getMonth()
        if (years > 0) return `${years} Jahre${months > 0 ? `, ${months} Monate` : ''}`
        return `${months} Monate`
      })()
    : null

  const activeMeds = medications.filter((m) => m.is_active)
  const pastMeds = medications.filter((m) => !m.is_active)

  const handleSaveNotes = async () => {
    await updateDog(dog.id, { notes: editNotes })
    setEditing(false)
  }

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto">
      {/* Dog Header */}
      <div className="bg-white rounded-2xl p-6 card-shadow mb-4 text-center">
        <div className="w-24 h-24 rounded-3xl bg-soft-apricot flex items-center justify-center text-5xl mx-auto mb-3">
          🐕
        </div>
        <h1 className="text-2xl font-bold text-coffee-bean">{dog.name}</h1>
        {dog.breed && <p className="text-faded-copper">{dog.breed}</p>}

        <div className="flex justify-center gap-6 mt-4">
          {age && (
            <div className="text-center">
              <Calendar size={18} className="mx-auto text-light-bronze mb-1" />
              <p className="text-xs text-faded-copper">Alter</p>
              <p className="text-sm font-semibold text-dark-text">{age}</p>
            </div>
          )}
          {dog.weight_kg && (
            <div className="text-center">
              <Weight size={18} className="mx-auto text-light-bronze mb-1" />
              <p className="text-xs text-faded-copper">Gewicht</p>
              <p className="text-sm font-semibold text-dark-text">{dog.weight_kg} kg</p>
            </div>
          )}
        </div>
      </div>

      {/* Notes */}
      <div className="bg-white rounded-2xl p-4 card-shadow mb-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold text-dark-text flex items-center gap-2">
            <FileText size={16} className="text-light-bronze" />
            Notizen
          </h2>
          <button
            onClick={() => {
              if (editing) {
                handleSaveNotes()
              } else {
                setEditNotes(dog.notes || '')
                setEditing(true)
              }
            }}
            className="text-xs text-coffee-bean font-semibold px-3 py-1 rounded-full bg-soft-apricot"
          >
            {editing ? 'Speichern' : 'Bearbeiten'}
          </button>
        </div>
        {editing ? (
          <div>
            <textarea
              value={editNotes}
              onChange={(e) => setEditNotes(e.target.value)}
              className="w-full border border-light-bronze rounded-xl px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-coffee-bean/30 min-h-[100px]"
            />
            <button
              onClick={() => setEditing(false)}
              className="text-xs text-faded-copper mt-1"
            >
              Abbrechen
            </button>
          </div>
        ) : (
          <p className="text-sm text-dark-text whitespace-pre-wrap">
            {dog.notes || 'Keine Notizen vorhanden'}
          </p>
        )}
      </div>

      {/* Active Medications */}
      <div className="bg-white rounded-2xl p-4 card-shadow mb-4">
        <h2 className="font-bold text-dark-text flex items-center gap-2 mb-3">
          <Pill size={16} className="text-light-bronze" />
          Aktive Medikamente
        </h2>
        {activeMeds.length > 0 ? (
          <div className="space-y-3">
            {activeMeds.map((med) => (
              <div key={med.id} className="bg-cream rounded-xl p-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-sm text-dark-text">💊 {med.name}</p>
                    {med.dosage && <p className="text-xs text-faded-copper">{med.dosage}</p>}
                    <p className="text-xs text-faded-copper">{med.frequency}</p>
                  </div>
                </div>
                {med.notes && (
                  <p className="text-xs text-faded-copper mt-1 italic">{med.notes}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-faded-copper">Keine aktiven Medikamente</p>
        )}
      </div>

      {/* Appointments */}
      <div className="bg-white rounded-2xl p-4 card-shadow mb-4">
        <h2 className="font-bold text-dark-text flex items-center gap-2 mb-3">
          🏥 Naechste Termine
        </h2>
        {appointments.length > 0 ? (
          <div className="space-y-3">
            {appointments.map((apt) => (
              <div key={apt.id} className="bg-cream rounded-xl p-3">
                <p className="font-semibold text-sm text-dark-text">{apt.title}</p>
                <div className="flex items-center gap-2 text-xs text-faded-copper mt-1">
                  <span>
                    📅 {new Date(apt.date + 'T12:00:00').toLocaleDateString('de-DE', {
                      weekday: 'short', day: 'numeric', month: 'long', year: 'numeric'
                    })}
                  </span>
                  {apt.time && <span>🕐 {apt.time.slice(0, 5)}</span>}
                </div>
                {apt.location && (
                  <p className="text-xs text-faded-copper mt-1">📍 {apt.location}</p>
                )}
                {apt.notes && (
                  <p className="text-xs text-faded-copper mt-1 italic">{apt.notes}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-faded-copper">Keine anstehenden Termine</p>
        )}
      </div>

      {/* Past Medications */}
      {pastMeds.length > 0 && (
        <div className="bg-white rounded-2xl p-4 card-shadow mb-6">
          <h2 className="font-bold text-dark-text flex items-center gap-2 mb-3 text-sm">
            Vergangene Medikamente
          </h2>
          <div className="space-y-2">
            {pastMeds.map((med) => (
              <div key={med.id} className="flex items-center gap-2 text-sm text-faded-copper">
                <span>💊</span>
                <span>{med.name}</span>
                <span className="text-xs">({med.frequency})</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
