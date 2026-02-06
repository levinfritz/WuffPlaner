'use client'

interface WeekCalendarProps {
  selectedDate: string
  onSelectDate: (date: string) => void
}

const DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

function getWeekDates(referenceDate: Date): Date[] {
  const day = referenceDate.getDay()
  const mondayOffset = day === 0 ? -6 : 1 - day
  const monday = new Date(referenceDate)
  monday.setDate(referenceDate.getDate() + mondayOffset)

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    return d
  })
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0]
}

function isToday(date: Date): boolean {
  return formatDate(date) === formatDate(new Date())
}

export default function WeekCalendar({ selectedDate, onSelectDate }: WeekCalendarProps) {
  const weekDates = getWeekDates(new Date(selectedDate + 'T12:00:00'))

  return (
    <div className="flex gap-1.5 overflow-x-auto pb-2 px-1 scrollbar-hide">
      {weekDates.map((date, i) => {
        const dateStr = formatDate(date)
        const selected = dateStr === selectedDate
        const today = isToday(date)

        return (
          <button
            key={dateStr}
            onClick={() => onSelectDate(dateStr)}
            className={`flex flex-col items-center py-2 px-3 rounded-xl min-w-[48px] transition-all ${
              selected
                ? 'bg-coffee-bean text-white'
                : today
                ? 'bg-soft-apricot text-coffee-bean'
                : 'bg-white text-dark-text hover:bg-soft-apricot/50'
            }`}
          >
            <span className="text-[10px] font-semibold uppercase">{DAYS[i]}</span>
            <span className={`text-lg font-bold ${selected ? '' : ''}`}>{date.getDate()}</span>
            {today && !selected && (
              <span className="w-1.5 h-1.5 rounded-full bg-coffee-bean mt-0.5" />
            )}
          </button>
        )
      })}
    </div>
  )
}
