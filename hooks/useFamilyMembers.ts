'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import type { FamilyMember } from '@/lib/database.types'

export function useFamilyMembers() {
  const [members, setMembers] = useState<FamilyMember[]>([])
  const [loading, setLoading] = useState(true)

  const fetchMembers = useCallback(async () => {
    const { data } = await supabase
      .from('family_members')
      .select('*')
      .order('created_at')
    if (data) setMembers(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchMembers()

    const channel = supabase
      .channel('family_members_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'family_members' }, () => {
        fetchMembers()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [fetchMembers])

  const addMember = async (member: { name: string; emoji: string; color: string }) => {
    const { data, error } = await supabase.from('family_members').insert(member).select().single()
    if (error) throw error
    return data
  }

  const updateMember = async (id: string, updates: Partial<FamilyMember>) => {
    const { error } = await supabase.from('family_members').update(updates).eq('id', id)
    if (error) throw error
  }

  const deleteMember = async (id: string) => {
    const { error } = await supabase.from('family_members').delete().eq('id', id)
    if (error) throw error
  }

  return { members, loading, addMember, updateMember, deleteMember }
}
