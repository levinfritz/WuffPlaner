export interface Database {
  public: {
    Tables: {
      family_members: {
        Row: FamilyMember
        Insert: Omit<FamilyMember, 'id' | 'created_at'> & { id?: string; created_at?: string }
        Update: Partial<Omit<FamilyMember, 'id'>>
      }
      dogs: {
        Row: Dog
        Insert: Omit<Dog, 'id' | 'created_at'> & { id?: string; created_at?: string }
        Update: Partial<Omit<Dog, 'id'>>
      }
      task_templates: {
        Row: TaskTemplate
        Insert: Omit<TaskTemplate, 'id' | 'created_at' | 'is_active' | 'recurrence'> & { id?: string; created_at?: string; is_active?: boolean; recurrence?: string }
        Update: Partial<Omit<TaskTemplate, 'id'>>
      }
      task_log: {
        Row: TaskLogEntry
        Insert: Omit<TaskLogEntry, 'id' | 'created_at' | 'date' | 'time_completed'> & { id?: string; created_at?: string; date?: string; time_completed?: string }
        Update: Partial<Omit<TaskLogEntry, 'id'>>
      }
      availability: {
        Row: Availability
        Insert: Omit<Availability, 'id' | 'created_at'> & { id?: string; created_at?: string }
        Update: Partial<Omit<Availability, 'id'>>
      }
      medications: {
        Row: Medication
        Insert: Omit<Medication, 'id' | 'created_at' | 'is_active'> & { id?: string; created_at?: string; is_active?: boolean }
        Update: Partial<Omit<Medication, 'id'>>
      }
      appointments: {
        Row: Appointment
        Insert: Omit<Appointment, 'id' | 'created_at' | 'reminder_sent'> & { id?: string; created_at?: string; reminder_sent?: boolean }
        Update: Partial<Omit<Appointment, 'id'>>
      }
    }
  }
}

export interface FamilyMember {
  id: string
  name: string
  emoji: string
  color: string
  created_at: string
}

export interface Dog {
  id: string
  name: string
  breed: string | null
  birth_date: string | null
  weight_kg: number | null
  photo_url: string | null
  notes: string | null
  created_at: string
}

export interface TaskTemplate {
  id: string
  dog_id: string | null
  title: string
  category: 'walk' | 'feed' | 'medication' | 'grooming' | 'vet' | 'other'
  description: string | null
  recurrence: 'daily' | 'weekly' | 'monthly' | 'once'
  recurrence_days: number[] | null
  time_of_day: string | null
  duration_minutes: number | null
  assigned_member_id: string | null
  is_active: boolean
  created_at: string
}

export interface TaskLogEntry {
  id: string
  template_id: string | null
  dog_id: string | null
  completed_by: string | null
  category: string
  title: string
  date: string
  time_completed: string | null
  duration_minutes: number | null
  notes: string | null
  photo_url: string | null
  created_at: string
}

export interface Availability {
  id: string
  member_id: string | null
  date: string
  status: 'available' | 'away' | 'maybe'
  time_from: string | null
  time_until: string | null
  note: string | null
  created_at: string
}

export interface Medication {
  id: string
  dog_id: string | null
  name: string
  dosage: string | null
  frequency: string
  start_date: string | null
  end_date: string | null
  notes: string | null
  is_active: boolean
  created_at: string
}

export interface Appointment {
  id: string
  dog_id: string | null
  title: string
  date: string
  time: string | null
  location: string | null
  notes: string | null
  reminder_sent: boolean
  created_at: string
}

export const CATEGORY_CONFIG: Record<string, { label: string; emoji: string }> = {
  walk: { label: 'Gassi', emoji: '🦮' },
  feed: { label: 'Fuettern', emoji: '🍖' },
  medication: { label: 'Medikament', emoji: '💊' },
  grooming: { label: 'Pflege', emoji: '✂️' },
  vet: { label: 'Tierarzt', emoji: '🏥' },
  other: { label: 'Sonstiges', emoji: '📋' },
}
