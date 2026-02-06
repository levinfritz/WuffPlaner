'use client'

interface StatsChartProps {
  data: { label: string; value: number; color: string; emoji: string }[]
  title?: string
}

export default function StatsChart({ data, title }: StatsChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value), 1)

  return (
    <div className="bg-white rounded-2xl p-4 card-shadow">
      {title && <h3 className="font-bold text-dark-text mb-3 text-sm">{title}</h3>}
      <div className="flex items-end gap-2 h-32">
        {data.map((item, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-xs font-semibold text-dark-text">{item.value}</span>
            <div className="w-full flex flex-col justify-end" style={{ height: '80px' }}>
              <div
                className="w-full rounded-t-lg transition-all"
                style={{
                  height: `${(item.value / maxValue) * 100}%`,
                  backgroundColor: item.color,
                  minHeight: item.value > 0 ? '8px' : '2px',
                }}
              />
            </div>
            <span className="text-lg">{item.emoji}</span>
            <span className="text-[10px] text-faded-copper font-medium truncate max-w-full">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
