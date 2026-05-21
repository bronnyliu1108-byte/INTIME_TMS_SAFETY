import { useState } from 'react'
import Badge from '../components/Badge.jsx'
import { driverProfiles } from '../data/safetyEvents.js'

export default function DriverProfilesPage() {
  const [activeDriver, setActiveDriver] = useState(driverProfiles[0])

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_360px] gap-4">
      <section className="overflow-hidden rounded border border-slate-200 bg-white shadow-panel">
        <div className="flex h-11 items-center justify-between border-b border-slate-200 px-3">
          <div className="text-[13px] font-bold text-slate-950">司机安全档案</div>
          <input className="filter-field w-[260px]" placeholder="搜索司机..." />
        </div>
        <table className="w-full table-fixed border-collapse text-left">
          <colgroup>
            <col />
            <col className="w-[110px]" />
            <col className="w-[140px]" />
            <col className="w-[155px]" />
            <col className="w-[130px]" />
            <col className="w-[150px]" />
            <col className="w-[78px]" />
          </colgroup>
          <thead>
            <tr className="bg-slate-50 text-[11px] font-bold uppercase text-slate-600">
              <Th>Driver</Th>
              <Th>Total Events</Th>
              <Th>High Risk Events</Th>
              <Th>Distracted Driving</Th>
              <Th>Harsh Driving</Th>
              <Th>Last Event Time</Th>
              <Th>Action</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {driverProfiles.map((profile) => (
              <tr key={profile.driver} className="text-[12px] hover:bg-slate-50">
                <Td className="font-semibold text-slate-950">{profile.driver}</Td>
                <Td>{profile.totalEvents}</Td>
                <Td>
                  {profile.highRiskEvents > 0 ? <Badge value="High" /> : <span className="text-slate-500">0</span>}
                </Td>
                <Td>{profile.distractedDriving}</Td>
                <Td>{profile.harshDriving}</Td>
                <Td>{profile.lastEventTime}</Td>
                <Td>
                  <button
                    type="button"
                    className="rounded border border-blue-200 bg-blue-50 px-2 py-1 text-[11px] font-semibold text-blue-700"
                    onClick={() => setActiveDriver(profile)}
                  >
                    View
                  </button>
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <aside className="rounded border border-slate-200 bg-white shadow-panel">
        <div className="border-b border-slate-200 bg-slate-50 px-3 py-2 text-[13px] font-bold">
          司机详情
        </div>
        <div className="space-y-3 p-3 text-[12px]">
          <Detail label="Driver" value={activeDriver.driver} />
          <Detail label="Total Events" value={activeDriver.totalEvents} />
          <Detail label="High Risk Events" value={activeDriver.highRiskEvents} />
          <Detail label="Distracted Driving" value={activeDriver.distractedDriving} />
          <Detail label="Harsh Driving" value={activeDriver.harshDriving} />
          <Detail label="Last Event Time" value={activeDriver.lastEventTime} />
          <button className="mt-2 h-8 w-full rounded bg-blue-600 text-[12px] font-semibold text-white" type="button">
            查看安全记录
          </button>
        </div>
      </aside>
    </div>
  )
}

function Detail({ label, value }) {
  return (
    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
      <span className="text-slate-500">{label}</span>
      <span className="text-right font-semibold text-slate-900">{value}</span>
    </div>
  )
}

function Th({ children }) {
  return <th className="whitespace-nowrap border-b border-slate-200 px-2.5 py-2">{children}</th>
}

function Td({ children, className = '' }) {
  return (
    <td className={`h-7 truncate whitespace-nowrap px-2.5 py-1 align-middle text-slate-700 ${className}`}>
      {children}
    </td>
  )
}
