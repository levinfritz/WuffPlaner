'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import type { Availability } from '@/lib/database.types'

export function useAvailability(dateFrom?: string, dateTo?: string) {
  const [availability, setAvailability] = useState<Availability[]>([])
  const [loading, setLoading] = useState(true)

  const fetchAvailability = useCallback(async () => {
    let query = supabase.from('availability').select('*').order('date')

    if (dateFrom) query = query.gte('date', dateFrom)
    if (dateTo) query = query.lte('date', dateTo)

    const { data } = await query
    if (data) setAvailability(data)
    setLoading(false)
  }, [dateFrom, dateTo])

  useEffect(() => {
    fetchAvailability()

    const channel = supabase
      .channel('availability_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'availability' }, () => {
        fetchAvailability()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [fetchAvailability])

  const setMemberAvailability = async (
    memberId: string,
    date: string,
    status: 'available' | 'away' | 'maybe',
    note?: string
  ) => {
    const { data: existing } = await supabase
      .from('availability')
      .select('id')
      .eq('member_id', memberId)
      .eq('date', date)
      .is('time_from', null)
      .maybeSingle()

    if (existing) {
      const { error } = await supabase
        .from('availability')
        .update({ status, note })
        .eq('id', existing.id)
      if (error) throw error
    } else {
      const { error } = await supabase
        .from('availability')
        .insert({ member_id: memberId, date, status, note })
      if (error) throw error
    }
  }

  return { availability, loading, setMemberAvailability }
}
