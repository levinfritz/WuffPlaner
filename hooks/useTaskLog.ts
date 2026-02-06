'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import type { TaskLogEntry } from '@/lib/database.types'

export function useTaskLog(dateFilter?: string) {
  const [entries, setEntries] = useState<TaskLogEntry[]>([])
  const [loading, setLoading] = useState(true)

  const fetchEntries = useCallback(async () => {
    let query = supabase
      .from('task_log')
      .select('*')
      .order('time_completed', { ascending: false })

    if (dateFilter) {
      query = query.eq('date', dateFilter)
    }

    const { data } = await query.limit(100)
    if (data) setEntries(data)
    setLoading(false)
  }, [dateFilter])

  useEffect(() => {
    fetchEntries()

    const channel = supabase
      .channel('task_log_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'task_log' }, () => {
        fetchEntries()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [fetchEntries])

  const addEntry = async (entry: {
    dog_id: string
    completed_by: string
    category: string
    title: string
    date?: string
    duration_minutes?: number
    notes?: string
    template_id?: string
  }) => {
    const { data, error } = await supabase
      .from('task_log')
      .insert({
        ...entry,
        date: entry.date || new Date().toISOString().split('T')[0],
      })
      .select()
      .single()
    if (error) throw error
    return data
  }

  const getWeekStats = useCallback(async () => {
    const today = new Date()
    const weekAgo = new Date(today)
    weekAgo.setDate(today.getDate() - 7)

    const { data } = await supabase
      .from('task_log')
      .select('*')
      .gte('date', weekAgo.toISOString().split('T')[0])
      .lte('date', today.toISOString().split('T')[0])

    return data || []
  }, [])

  return { entries, loading, addEntry, getWeekStats }
}
