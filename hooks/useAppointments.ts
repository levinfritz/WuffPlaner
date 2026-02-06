'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import type { Appointment } from '@/lib/database.types'

export function useAppointments(dogId?: string) {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)

  const fetchAppointments = useCallback(async () => {
    let query = supabase.from('appointments').select('*').order('date').gte('date', new Date().toISOString().split('T')[0])
    if (dogId) query = query.eq('dog_id', dogId)

    const { data } = await query
    if (data) setAppointments(data)
    setLoading(false)
  }, [dogId])

  useEffect(() => {
    fetchAppointments()

    const channel = supabase
      .channel('appointments_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'appointments' }, () => {
        fetchAppointments()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [fetchAppointments])

  const addAppointment = async (apt: Omit<Appointment, 'id' | 'created_at' | 'reminder_sent'>) => {
    const { data, error } = await supabase.from('appointments').insert(apt).select().single()
    if (error) throw error
    return data
  }

  const updateAppointment = async (id: string, updates: Partial<Appointment>) => {
    const { error } = await supabase.from('appointments').update(updates).eq('id', id)
    if (error) throw error
  }

  const deleteAppointment = async (id: string) => {
    const { error } = await supabase.from('appointments').delete().eq('id', id)
    if (error) throw error
  }

  return { appointments, loading, addAppointment, updateAppointment, deleteAppointment }
}
