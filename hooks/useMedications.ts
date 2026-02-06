'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import type { Medication } from '@/lib/database.types'

export function useMedications(dogId?: string) {
  const [medications, setMedications] = useState<Medication[]>([])
  const [loading, setLoading] = useState(true)

  const fetchMedications = useCallback(async () => {
    let query = supabase.from('medications').select('*').order('created_at', { ascending: false })
    if (dogId) query = query.eq('dog_id', dogId)

    const { data } = await query
    if (data) setMedications(data)
    setLoading(false)
  }, [dogId])

  useEffect(() => {
    fetchMedications()

    const channel = supabase
      .channel('medications_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'medications' }, () => {
        fetchMedications()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [fetchMedications])

  const addMedication = async (med: Omit<Medication, 'id' | 'created_at'>) => {
    const { data, error } = await supabase.from('medications').insert(med).select().single()
    if (error) throw error
    return data
  }

  const updateMedication = async (id: string, updates: Partial<Medication>) => {
    const { error } = await supabase.from('medications').update(updates).eq('id', id)
    if (error) throw error
  }

  return { medications, loading, addMedication, updateMedication }
}
