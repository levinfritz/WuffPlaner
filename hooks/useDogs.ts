'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import type { Dog } from '@/lib/database.types'

export function useDogs() {
  const [dogs, setDogs] = useState<Dog[]>([])
  const [loading, setLoading] = useState(true)

  const fetchDogs = useCallback(async () => {
    const { data } = await supabase.from('dogs').select('*').order('created_at')
    if (data) setDogs(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchDogs()

    const channel = supabase
      .channel('dogs_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'dogs' }, () => {
        fetchDogs()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [fetchDogs])

  const updateDog = async (id: string, updates: Partial<Dog>) => {
    const { error } = await supabase.from('dogs').update(updates).eq('id', id)
    if (error) throw error
  }

  const dog = dogs[0] ?? null

  return { dogs, dog, loading, updateDog }
}
