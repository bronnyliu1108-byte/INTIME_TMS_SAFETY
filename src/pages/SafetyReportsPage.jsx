import { safetyEvents } from '../data/safetyEvents.js'

const driverRanking = [
  ['1050AA / Alex Zhang', 2, 2],
  ['1050CC / Chris Wang', 1, 1],
  ['1050EE / Eric Zhao', 1, 1],
  ['1050LL / Lily Xu', 1, 1],
  ['1050PP / Paul Wu', 1, 1],
]

const trend = [2, 4, 3, 5, 6, 4, 7]
const typeDistribution = [
  ['Distracted Driving', 7, 'bg-blue-600'],
  ['Harsh Driving', 5, 'bg-orange-500'],
  ['Safety Compliance', 3, 'bg-slate-500'],
  ['Speeding', 1, 'bg-red-500'],
]

export default function SafetyReportsPage() {
  const highRisk = safetyEvents.filter((event) => event.severity === 'High').length
  const pending = safetyEvents.filter((event) => event.status === 'Pending').length

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-3">
        <Metric title="总事件数" value={safetyEvents.length} label="TOTAL EVENTS" />
        <Metric title="高风险事件" value={highRisk} label="HIGH RISK" />
        <Metric title="待处理" value={pending} label="PENDING" />
        <Metric title="确认率" value="40%" label="CONFIRMED RATE" />
      </div>

      <div className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-4">
        <section className="rounded border border-slate-200 bg-white shadow-panel">
          <PanelTitle title="风险司机排行" />
          <div className="p-3">
            <table className="w-full table-fixed text-left text-[12px]">
              <colgroup>
                <col />
                <col className="w-[90px]" />
                <col className="w-[110px]" />
              </colgroup>
              <thead className="bg-slate-50 text-[11px] uppercase text-slate-600">
                <tr>
                  <th className="px-3 py-2">Driver</th>
                  <th className="px-3 py-2">Events</th>
                  <th className="px-3 py-2">High Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {driverRanking.map(([driver, total, high]) => (
                  <tr key={driver}>
                    <td className="truncate whitespace-nowrap px-2.5 py-1.5 font-semibold text-slate-900">{driver}</td>
                    <td className="px-2.5 py-1.5">{total}</td>
                    <td className="px-2.5 py-1.5 text-red-600">{high}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded border border-slate-200 bg-white shadow-panel">
          <PanelTitle title="事件趋势" />
          <div className="flex h-[228px] items-end gap-5 px-6 pb-6 pt-4">
            {trend.map((value, index) => (
              <div key={index} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t bg-blue-500" style={{ height: `${value * 20}px` }} />
                <span className="text-[11px] text-slate-500">D{index + 1}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded border border-slate-200 bg-white shadow-panel">
        <PanelTitle title="类型分布" />
        <div className="grid grid-cols-4 gap-3 p-3">
          {typeDistribution.map(([label, value, color]) => (
            <div key={label} className="rounded border border-slate-200 p-3">
              <div className="mb-2 flex items-center justify-between text-[12px]">
                <span className="font-semibold text-slate-700">{label}</span>
                <span className="font-bold text-slate-950">{value}</span>
              </div>
              <div className="h-2 rounded bg-slate-100">
                <div className={`h-2 rounded ${color}`} style={{ width: `${(value / 7) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function Metric({ title, value, label }) {
  return (
    <section className="rounded border border-slate-200 border-l-2 border-l-blue-500 bg-white px-3 py-3 shadow-panel">
      <div className="text-[10px] font-semibold uppercase text-slate-500">{label}</div>
      <div className="mt-1 text-[20px] font-bold leading-6 text-slate-950">{value}</div>
      <div className="mt-1 text-[12px] text-slate-500">{title}</div>
    </section>
  )
}

function PanelTitle({ title }) {
  return (
    <div className="border-b border-slate-200 bg-slate-50 px-3 py-2 text-[13px] font-bold text-slate-950">
      {title}
    </div>
  )
}
