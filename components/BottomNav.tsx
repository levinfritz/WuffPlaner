'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Calendar, PawPrint, Dog, Users } from 'lucide-react'

const tabs = [
  { href: '/', icon: Home, label: 'Heute', emoji: '🏠' },
  { href: '/plan', icon: Calendar, label: 'Plan', emoji: '📅' },
  { href: '/log', icon: PawPrint, label: 'Log', emoji: '🐾' },
  { href: '/dog', icon: Dog, label: 'Hund', emoji: '🐕' },
  { href: '/family', icon: Users, label: 'Familie', emoji: '👨‍👩‍👧‍👦' },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-soft-apricot z-50"
         style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="flex justify-around items-center max-w-lg mx-auto">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center py-2 px-3 min-w-[64px] min-h-[56px] justify-center transition-colors ${
                isActive
                  ? 'text-coffee-bean'
                  : 'text-faded-copper/60 hover:text-faded-copper'
              }`}
            >
              <span className="text-xl mb-0.5">{tab.emoji}</span>
              <span className={`text-[10px] font-semibold ${isActive ? 'text-coffee-bean' : ''}`}>
                {tab.label}
              </span>
              {isActive && (
                <span className="absolute top-0 w-8 h-0.5 bg-coffee-bean rounded-full" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
