-- WuffPlaner Seed Data

-- Hund
INSERT INTO dogs (id, name, breed, birth_date, weight_kg, notes) VALUES
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Balu', 'Golden Retriever', '2024-03-15', 28.5, 'Allergie gegen Huhn. Chipnummer: 276098106543210. Tasso-Nr: DE-1234567. Liebt Wasser und Apportieren.');

-- Familienmitglieder
INSERT INTO family_members (id, name, emoji, color) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Papa', '👨', '#6f4e37'),
  ('22222222-2222-2222-2222-222222222222', 'Mama', '👩', '#a67b5b'),
  ('33333333-3333-3333-3333-333333333333', 'Lena', '🧒', '#d99a6c'),
  ('44444444-4444-4444-4444-444444444444', 'Max', '👦', '#ecb176');

-- Task-Templates
INSERT INTO task_templates (dog_id, title, category, recurrence, time_of_day, duration_minutes, assigned_member_id) VALUES
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Morgenspaziergang', 'walk', 'daily', '07:00', 30, '11111111-1111-1111-1111-111111111111'),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Mittagsrunde', 'walk', 'daily', '12:30', 20, '22222222-2222-2222-2222-222222222222'),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Abendspaziergang', 'walk', 'daily', '18:00', 45, '33333333-3333-3333-3333-333333333333'),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Morgenfuetterung', 'feed', 'daily', '07:30', 5, '11111111-1111-1111-1111-111111111111'),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Abendfuetterung', 'feed', 'daily', '18:30', 5, '22222222-2222-2222-2222-222222222222'),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Buersten', 'grooming', 'weekly', '10:00', 15, '33333333-3333-3333-3333-333333333333'),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Wurmkur', 'medication', 'monthly', '08:00', 5, '22222222-2222-2222-2222-222222222222'),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Zeckenschutz', 'medication', 'monthly', '08:00', 5, '11111111-1111-1111-1111-111111111111');

-- Medikamente
INSERT INTO medications (dog_id, name, dosage, frequency, start_date, is_active, notes) VALUES
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Wurmkur Milbemax', '1 Tablette', 'Alle 3 Monate', '2025-01-15', true, 'Naechste Gabe im April'),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Zeckenschutz Bravecto', '1 Kautablette', 'Alle 3 Monate', '2025-03-01', true, 'Maerz bis Oktober');

-- Termine
INSERT INTO appointments (dog_id, title, date, time, location, notes) VALUES
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Jahresimpfung', '2026-03-15', '10:00', 'Tierarztpraxis Dr. Mueller', 'Tollwut + Kombiimpfung'),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Zahnkontrolle', '2026-04-20', '14:30', 'Tierarztpraxis Dr. Mueller', 'Zahnstein pruefen lassen');

-- Task-Log (letzte Tage)
INSERT INTO task_log (dog_id, completed_by, category, title, date, time_completed, duration_minutes) VALUES
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '11111111-1111-1111-1111-111111111111', 'walk', 'Morgenspaziergang', CURRENT_DATE - 1, (CURRENT_DATE - 1 + TIME '07:15')::timestamptz, 35),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '22222222-2222-2222-2222-222222222222', 'walk', 'Mittagsrunde', CURRENT_DATE - 1, (CURRENT_DATE - 1 + TIME '12:45')::timestamptz, 20),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '33333333-3333-3333-3333-333333333333', 'walk', 'Abendspaziergang', CURRENT_DATE - 1, (CURRENT_DATE - 1 + TIME '18:20')::timestamptz, 50),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '11111111-1111-1111-1111-111111111111', 'feed', 'Morgenfuetterung', CURRENT_DATE - 1, (CURRENT_DATE - 1 + TIME '07:30')::timestamptz, 5),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '22222222-2222-2222-2222-222222222222', 'feed', 'Abendfuetterung', CURRENT_DATE - 1, (CURRENT_DATE - 1 + TIME '18:30')::timestamptz, 5),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '11111111-1111-1111-1111-111111111111', 'walk', 'Morgenspaziergang', CURRENT_DATE - 2, (CURRENT_DATE - 2 + TIME '07:00')::timestamptz, 30),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '44444444-4444-4444-4444-444444444444', 'walk', 'Mittagsrunde', CURRENT_DATE - 2, (CURRENT_DATE - 2 + TIME '13:00')::timestamptz, 25),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '22222222-2222-2222-2222-222222222222', 'walk', 'Abendspaziergang', CURRENT_DATE - 2, (CURRENT_DATE - 2 + TIME '18:00')::timestamptz, 40),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '33333333-3333-3333-3333-333333333333', 'feed', 'Morgenfuetterung', CURRENT_DATE - 2, (CURRENT_DATE - 2 + TIME '07:45')::timestamptz, 5),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '11111111-1111-1111-1111-111111111111', 'feed', 'Abendfuetterung', CURRENT_DATE - 2, (CURRENT_DATE - 2 + TIME '18:30')::timestamptz, 5),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '22222222-2222-2222-2222-222222222222', 'walk', 'Morgenspaziergang', CURRENT_DATE, (CURRENT_DATE + TIME '07:10')::timestamptz, 30),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', '11111111-1111-1111-1111-111111111111', 'feed', 'Morgenfuetterung', CURRENT_DATE, (CURRENT_DATE + TIME '07:35')::timestamptz, 5);

-- Verfuegbarkeiten
INSERT INTO availability (member_id, date, status, note) VALUES
  ('11111111-1111-1111-1111-111111111111', CURRENT_DATE, 'available', NULL),
  ('22222222-2222-2222-2222-222222222222', CURRENT_DATE, 'available', NULL),
  ('33333333-3333-3333-3333-333333333333', CURRENT_DATE, 'available', 'Nach der Schule ab 14 Uhr'),
  ('44444444-4444-4444-4444-444444444444', CURRENT_DATE, 'away', 'Bei Freunden'),
  ('11111111-1111-1111-1111-111111111111', CURRENT_DATE + 1, 'available', NULL),
  ('22222222-2222-2222-2222-222222222222', CURRENT_DATE + 1, 'away', 'Dienstreise'),
  ('33333333-3333-3333-3333-333333333333', CURRENT_DATE + 1, 'available', NULL),
  ('44444444-4444-4444-4444-444444444444', CURRENT_DATE + 1, 'available', NULL);
