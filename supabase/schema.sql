-- WuffPlaner Database Schema
-- Familien-Hunde-Planungs-App

-- Familienmitglieder
CREATE TABLE family_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  emoji TEXT NOT NULL DEFAULT '👤',
  color TEXT NOT NULL DEFAULT '#6f4e37',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Hunde-Profil
CREATE TABLE dogs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  breed TEXT,
  birth_date DATE,
  weight_kg DECIMAL,
  photo_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Wiederkehrende Aufgaben (Templates)
CREATE TABLE task_templates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  dog_id UUID REFERENCES dogs(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('walk', 'feed', 'medication', 'grooming', 'vet', 'other')),
  description TEXT,
  recurrence TEXT NOT NULL DEFAULT 'daily' CHECK (recurrence IN ('daily', 'weekly', 'monthly', 'once')),
  recurrence_days INTEGER[],
  time_of_day TIME,
  duration_minutes INTEGER,
  assigned_member_id UUID REFERENCES family_members(id),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Tatsaechliche Aufgaben-Eintraege (Log)
CREATE TABLE task_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  template_id UUID REFERENCES task_templates(id) ON DELETE SET NULL,
  dog_id UUID REFERENCES dogs(id) ON DELETE CASCADE,
  completed_by UUID REFERENCES family_members(id),
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  time_completed TIMESTAMPTZ DEFAULT now(),
  duration_minutes INTEGER,
  notes TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Wochenplan: Wer ist wann verfuegbar/abwesend
CREATE TABLE availability (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  member_id UUID REFERENCES family_members(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('available', 'away', 'maybe')),
  time_from TIME,
  time_until TIME,
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(member_id, date, time_from)
);

-- Medikamente / Behandlungen
CREATE TABLE medications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  dog_id UUID REFERENCES dogs(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  dosage TEXT,
  frequency TEXT NOT NULL,
  start_date DATE,
  end_date DATE,
  notes TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Tierarzt-Termine und wichtige Daten
CREATE TABLE appointments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  dog_id UUID REFERENCES dogs(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  date DATE NOT NULL,
  time TIME,
  location TEXT,
  notes TEXT,
  reminder_sent BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Aktiviere Realtime fuer alle Tabellen
ALTER PUBLICATION supabase_realtime ADD TABLE family_members;
ALTER PUBLICATION supabase_realtime ADD TABLE dogs;
ALTER PUBLICATION supabase_realtime ADD TABLE task_templates;
ALTER PUBLICATION supabase_realtime ADD TABLE task_log;
ALTER PUBLICATION supabase_realtime ADD TABLE availability;
ALTER PUBLICATION supabase_realtime ADD TABLE medications;
ALTER PUBLICATION supabase_realtime ADD TABLE appointments;
