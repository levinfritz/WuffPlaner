'use client'

import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'wuffplaner_current_member'

export function useCurrentMember() {
  const [currentMemberId, setCurrentMemberId] = useState<string | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    setCurrentMemberId(stored)
    setIsLoaded(true)
  }, [])

  const selectMember = useCallback((memberId: string) => {
    localStorage.setItem(STORAGE_KEY, memberId)
    setCurrentMemberId(memberId)
  }, [])

  const clearMember = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setCurrentMemberId(null)
  }, [])

  return { currentMemberId, isLoaded, selectMember, clearMember }
}
