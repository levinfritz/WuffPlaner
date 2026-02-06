# WuffPlaner

Familien-Hunde-Planungs-PWA zur Koordination der Hundebetreuung.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Sprache:** TypeScript
- **Styling:** Tailwind CSS v4 (Theme via `@theme inline` in `globals.css`)
- **Datenbank:** Supabase (Cloud) - PostgreSQL + Realtime Subscriptions
- **Icons:** Lucide React
- **Fonts:** Nunito (Body), Baloo 2 (Headings) - via Google Fonts `<link>`
- **PWA:** Eigener Service Worker (`public/sw.js`), kein next-pwa

## Befehle

- `npm run dev` - Entwicklungsserver starten
- `npm run dev -- -H 0.0.0.0` - Im Heimnetzwerk erreichbar machen
- `npm run build` - Produktions-Build
- `npm run lint` - ESLint ausfuehren

## Projektstruktur

```
app/            - Next.js App Router Seiten
  page.tsx      - Dashboard / Heute (Startseite)
  plan/         - Wochenplan
  log/          - Gassi & Fuettern Log
  dog/          - Hund-Profil
  family/       - Familie & Einstellungen
components/     - React Komponenten
hooks/          - Custom Hooks (Supabase + localStorage)
lib/            - Supabase Client + TypeScript Types
public/         - PWA Manifest, Service Worker, Icons
supabase/       - SQL Schema + Seed Data
```

## Architektur-Entscheidungen

- **Kein Auth/Login:** App laeuft im lokalen Netzwerk, Familienmitglied-Auswahl via localStorage (`wuffplaner_current_member`)
- **Supabase ohne Database-Generics:** `createClient()` ohne `<Database>` Generic, da die Supabase-JS v2 Typen inkompatibel mit handgeschriebenen Types sind. Eigene Interfaces in `lib/database.types.ts`
- **Alle Seiten sind `'use client'`:** Weil sie Supabase Realtime Subscriptions und localStorage nutzen
- **RLS mit offenen Policies:** `USING (true) WITH CHECK (true)` auf allen Tabellen - bewusst offen fuer Familien-Nutzung
- **Service Worker manuell:** Statt next-pwa ein eigener `public/sw.js` mit Network-First + Cache-Fallback Strategie

## Farbpalette

| Variable | Hex | Verwendung |
|---|---|---|
| `coffee-bean` | `#6f4e37` | Primaerfarbe, Navigation, Buttons |
| `faded-copper` | `#a67b5b` | Sekundaerfarbe, aktive States |
| `soft-apricot` | `#fed8b1` | Hintergruende, Cards |
| `light-bronze` | `#d99a6c` | Akzente, Hover, Borders |
| `light-caramel` | `#ecb176` | Highlights, CTAs |
| `cream` | `#fef9f0` | Page Background |
| `dark-text` | `#3d2b1f` | Textfarbe |

Tailwind-Klassen: `bg-coffee-bean`, `text-faded-copper`, `border-light-bronze` etc.

## Supabase

- **Projekt-URL:** `https://qpudvliysnyanbuwdjwo.supabase.co`
- **7 Tabellen:** `family_members`, `dogs`, `task_templates`, `task_log`, `availability`, `medications`, `appointments`
- **Realtime** ist auf allen Tabellen aktiviert
- Schema in `supabase/schema.sql`, Seed-Daten in `supabase/seed.sql`

## Konventionen

- Deutsche UI-Texte durchgehend
- Mobile-First Design (max-w-lg fuer Content-Container)
- Abgerundete Ecken: `rounded-2xl` fuer Cards, `rounded-xl` fuer Buttons
- Warme Schatten: `card-shadow` / `card-shadow-hover` CSS-Klassen
- Animationen: `animate-paw-bounce`, `animate-fade-in`, `animate-confetti`
- Touch-Targets: mindestens 44x44px
- Bottom-Navigation mit 5 Tabs fuer Mobile
