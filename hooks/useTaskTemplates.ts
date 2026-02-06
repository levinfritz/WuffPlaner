'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import type { TaskTemplate } from '@/lib/database.types'

export function useTaskTemplates() {
  const [templates, setTemplates] = useState<TaskTemplate[]>([])
  const [loading, setLoading] = useState(true)

  const fetchTemplates = useCallback(async () => {
    const { data } = await supabase
      .from('task_templates')
      .select('*')
      .eq('is_active', true)
      .order('time_of_day')
    if (data) setTemplates(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchTemplates()

    const channel = supabase
      .channel('task_templates_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'task_templates' }, () => {
        fetchTemplates()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [fetchTemplates])

  const addTemplate = async (template: Omit<TaskTemplate, 'id' | 'created_at' | 'is_active'>) => {
    const { data, error } = await supabase.from('task_templates').insert(template).select().single()
    if (error) throw error
    return data
  }

  const updateTemplate = async (id: string, updates: Partial<TaskTemplate>) => {
    const { error } = await supabase.from('task_templates').update(updates).eq('id', id)
    if (error) throw error
  }

  const deleteTemplate = async (id: string) => {
    const { error } = await supabase.from('task_templates').update({ is_active: false }).eq('id', id)
    if (error) throw error
  }

  return { templates, loading, addTemplate, updateTemplate, deleteTemplate }
}
