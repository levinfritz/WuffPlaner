# WuffPlaner - Familien-Hunde-Planungs-App

Eine Progressive Web App (PWA) zur Koordination der Hundebetreuung in der Familie. Laeuft lokal im Heimnetzwerk, kein Login noetig.

## Voraussetzungen

- Node.js 18+ (empfohlen: 20+)
- Docker Desktop (fuer Supabase lokal)
- npm

## Setup-Anleitung

### 1. Supabase lokal starten

```bash
# Im Projektverzeichnis:
npx supabase init
npx supabase start
```

Nach dem Start zeigt Supabase die URL und den Anon Key an. Diese Werte brauchst du im naechsten Schritt.

### 2. Datenbank einrichten

```bash
# Schema importieren
npx supabase db reset
```

Oder manuell im Supabase Studio (http://localhost:54323):
1. Oeffne den SQL-Editor
2. Fuehre den Inhalt von `supabase/schema.sql` aus
3. Fuehre den Inhalt von `supabase/seed.sql` aus

### 3. Umgebungsvariablen konfigurieren

```bash
cp .env.local.example .env.local
```

Trage die Werte aus Schritt 1 ein:

```
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=dein-anon-key
```

Den Anon Key findest du in der Ausgabe von `npx supabase start` oder unter `npx supabase status`.

### 4. App starten

```bash
npm install
npm run dev
```

Die App laeuft auf `http://localhost:3000`.

Damit alle Geraete im Heimnetzwerk zugreifen koennen:

```bash
npm run dev -- -H 0.0.0.0
```

Oder fuer Produktion:

```bash
npm run build
npm start -- -H 0.0.0.0
```

Die App ist dann erreichbar unter `http://DEINE-IP:3000` (z.B. `http://192.168.1.100:3000`).

IP-Adresse herausfinden:
- **Mac:** `ifconfig | grep "inet " | grep -v 127.0.0.1`
- **Linux:** `hostname -I`
- **Windows:** `ipconfig`

### 5. PWA auf dem Handy installieren

1. Oeffne die App-URL im Browser des Handys
2. **iOS (Safari):** Teilen-Button > "Zum Home-Bildschirm"
3. **Android (Chrome):** Drei-Punkte-Menue > "App installieren" oder "Zum Startbildschirm hinzufuegen"

## Benutzung

Beim ersten Oeffnen waehlt jedes Familienmitglied seinen Namen aus. Die Auswahl wird im Browser gespeichert.

### Tabs

- **Heute:** Tagesueberblick mit allen Aufgaben und Verfuegbarkeiten
- **Plan:** Wochenkalender mit Aufgaben und Abwesenheiten
- **Log:** Chronologischer Feed aller erledigten Aufgaben mit Statistiken
- **Hund:** Profil, Medikamente und Tierarzt-Termine
- **Familie:** Mitglieder verwalten und Statistiken einsehen

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Supabase (PostgreSQL + Realtime)
- PWA mit Service Worker

## Seed-Daten

Die Beispieldaten enthalten:
- Hund: Balu (Golden Retriever, 2 Jahre)
- Familie: Papa, Mama, Lena, Max
- Aufgaben: Morgen-/Mittags-/Abendspaziergang, Fuetterungen, Pflege, Medikamente
- Einige Log-Eintraege der letzten Tage
