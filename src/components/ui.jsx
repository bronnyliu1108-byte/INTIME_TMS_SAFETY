export function Card({ title, action, children, className = '' }) {
  return (
    <section className={`rounded-xl border border-slate-200 bg-white shadow-sm ${className}`}>
      {(title || action) && (
        <div className="flex h-12 items-center justify-between border-b border-slate-100 px-5">
          <h2 className="text-[17px] font-bold text-slate-950">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

const badgeClass = {
  高风险: 'bg-red-50 text-red-700 ring-red-200',
  警告: 'bg-orange-50 text-orange-700 ring-orange-200',
  正常: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  待处理: 'bg-orange-50 text-orange-700 ring-orange-200',
  已确认: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  不成立: 'bg-slate-100 text-slate-500 ring-slate-200',
  High: 'bg-red-50 text-red-700 ring-red-200',
  Medium: 'bg-orange-50 text-orange-700 ring-orange-200',
  Low: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
}

export function Badge({ children, tone }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-[13px] font-semibold ring-1 ring-inset ${
        badgeClass[tone || children] || 'bg-slate-100 text-slate-600 ring-slate-200'
      }`}
    >
      {children}
    </span>
  )
}

export function Field({ children, type = 'select' }) {
  if (type === 'input') {
    return <input className="filter-field" defaultValue={children} />
  }

  return (
    <select className="filter-field" defaultValue={children[0]}>
      {children.map((item) => (
        <option key={item}>{item}</option>
      ))}
    </select>
  )
}

export function Table({ columns, rows, renderRow, minWidth = '1100px' }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full table-fixed border-collapse text-left" style={{ minWidth }}>
        <thead>
          <tr className="bg-slate-50 text-[14px] font-semibold text-slate-500">
            {columns.map((column, index) => (
              <th key={index} className="whitespace-nowrap px-4 py-3" style={{ width: column.width }}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-[14px]">{rows.map(renderRow)}</tbody>
      </table>
    </div>
  )
}

export function Td({ children, className = '' }) {
  return <td className={`h-14 truncate whitespace-nowrap px-4 py-3 align-middle text-slate-700 ${className}`}>{children}</td>
}

export function StatCard({ title, value, tone = 'blue', delta, icon }) {
  const toneMap = {
    blue: 'bg-blue-50 text-blue-600',
    orange: 'bg-orange-50 text-orange-600',
    green: 'bg-emerald-50 text-emerald-600',
    red: 'bg-red-50 text-red-600',
    yellow: 'bg-amber-50 text-amber-600',
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div className={`flex h-11 w-11 items-center justify-center rounded-full ${toneMap[tone]}`}>
          <span className="text-[20px] font-bold">{icon}</span>
        </div>
        <div>
          <div className="text-[14px] font-semibold text-slate-500">{title}</div>
          <div className="mt-1 text-3xl font-bold text-slate-950">{value}</div>
        </div>
      </div>
      {delta && <div className="mt-4 text-[13px] text-slate-500">较昨日 <span className={delta.includes('↑') ? 'text-red-600' : 'text-emerald-600'}>{delta}</span></div>}
    </section>
  )
}
