'use client'

import { useFamilyMembers } from '@/hooks/useFamilyMembers'
import { useCurrentMember } from '@/hooks/useCurrentMember'

export default function MemberPicker() {
  const { members, loading } = useFamilyMembers()
  const { selectMember } = useCurrentMember()

  if (loading) {
    return (
      <div className="fixed inset-0 bg-cream flex items-center justify-center z-[100]">
        <div className="text-4xl animate-paw-bounce">🐾</div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-cream flex items-center justify-center z-[100] p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="text-5xl block mb-4">🐾</span>
          <h1 className="text-3xl font-bold text-coffee-bean">WuffPlaner</h1>
          <p className="text-faded-copper mt-2 text-lg">Wer bist du?</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {members.map((member) => (
            <button
              key={member.id}
              onClick={() => selectMember(member.id)}
              className="bg-white rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-all active:scale-95 flex flex-col items-center gap-2 border-2 border-transparent hover:border-light-bronze"
            >
              <span className="text-4xl">{member.emoji}</span>
              <span className="font-semibold text-dark-text text-lg">{member.name}</span>
            </button>
          ))}
        </div>

        {members.length === 0 && (
          <div className="text-center text-faded-copper mt-4">
            <p>Noch keine Familienmitglieder angelegt.</p>
            <p className="text-sm mt-2">Bitte fuege zuerst Daten in Supabase ein.</p>
          </div>
        )}
      </div>
    </div>
  )
}
