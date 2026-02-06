'use client'

import { useCurrentMember } from '@/hooks/useCurrentMember'
import BottomNav from './BottomNav'
import MemberPicker from './MemberPicker'
import PWARegister from './PWARegister'

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const { currentMemberId, isLoaded } = useCurrentMember()

  if (!isLoaded) {
    return (
      <div className="fixed inset-0 bg-cream flex items-center justify-center">
        <div className="text-center">
          <span className="text-5xl block animate-paw-bounce">🐾</span>
          <p className="text-coffee-bean font-bold text-xl mt-4">WuffPlaner</p>
        </div>
      </div>
    )
  }

  if (!currentMemberId) {
    return <MemberPicker />
  }

  return (
    <>
      <PWARegister />
      <main className="pb-24 min-h-dvh">
        {children}
      </main>
      <BottomNav />
    </>
  )
}
