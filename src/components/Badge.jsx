const badgeStyles = {
  High: 'bg-red-50 text-red-600 ring-red-200',
  Medium: 'bg-orange-50 text-orange-600 ring-orange-200',
  Low: 'bg-slate-100 text-slate-600 ring-slate-200',
  Pending: 'bg-orange-50 text-orange-600 ring-orange-200',
  Confirmed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Ignored: 'bg-slate-100 text-slate-500 ring-slate-200',
}

export default function Badge({ value }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium leading-4 ring-1 ring-inset ${
        badgeStyles[value] || 'bg-slate-100 text-slate-600 ring-slate-200'
      }`}
    >
      <span className="mr-1 h-1.5 w-1.5 rounded-full bg-current" />
      {value}
    </span>
  )
}
