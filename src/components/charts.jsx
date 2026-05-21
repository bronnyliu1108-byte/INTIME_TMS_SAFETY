export function BarChart({ data, height = 170 }) {
  const max = Math.max(...data.map((item) => item.value))

  return (
    <div className="flex items-end gap-4 px-4 pb-4 pt-5" style={{ height }}>
      {data.map((item) => (
        <div key={item.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
          <div className="flex w-full items-end rounded bg-slate-100" style={{ height: height - 70 }}>
            <div className={`w-full rounded ${item.color}`} style={{ height: `${(item.value / max) * 100}%` }} />
          </div>
          <div className="w-full truncate text-center text-[11px] text-slate-500">{item.label}</div>
        </div>
      ))}
    </div>
  )
}

export function LineChart({ data, height = 170 }) {
  const max = Math.max(...data.map((item) => item.value))
  const points = data
    .map((item, index) => `${(index / (data.length - 1)) * 100},${100 - (item.value / max) * 82}`)
    .join(' ')

  return (
    <div className="px-4 pb-4 pt-4" style={{ height }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-[calc(100%-24px)] w-full overflow-visible">
        <polyline points={points} fill="none" stroke="#2563eb" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
        {data.map((item, index) => (
          <circle key={item.label} cx={(index / (data.length - 1)) * 100} cy={100 - (item.value / max) * 82} r="1.7" fill="#2563eb" />
        ))}
      </svg>
      <div className="mt-2 grid text-[11px] text-slate-500" style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }}>
        {data.map((item) => (
          <span key={item.label} className="text-center">{item.label}</span>
        ))}
      </div>
    </div>
  )
}

export function Placeholder({ label, sublabel }) {
  return (
    <div className="flex h-full min-h-[180px] items-center justify-center rounded-md border border-dashed border-slate-300 bg-slate-50">
      <div className="text-center">
        <div className="mx-auto mb-3 h-12 w-16 rounded border border-slate-300 bg-white" />
        <div className="text-[13px] font-semibold text-slate-700">{label}</div>
        {sublabel && <div className="mt-1 text-[11px] text-slate-500">{sublabel}</div>}
      </div>
    </div>
  )
}
