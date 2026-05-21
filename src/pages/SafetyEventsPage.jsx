import { useMemo, useState } from 'react'
import Badge from '../components/Badge.jsx'
import EventDrawer from '../components/EventDrawer.jsx'
import { safetyEvents } from '../data/safetyEvents.js'

const filters = {
  drivers: ['All Drivers', ...Array.from(new Set(safetyEvents.map((event) => event.driver)))],
  vehicles: ['All Vehicles', ...Array.from(new Set(safetyEvents.map((event) => event.vehicle)))],
  types: ['All Types', ...Array.from(new Set(safetyEvents.map((event) => event.eventType)))],
  severity: ['All Severity', 'High', 'Medium', 'Low'],
  status: ['All Status', 'Pending', 'Confirmed', 'Ignored'],
}

export default function SafetyEventsPage() {
  const [selectedEvent, setSelectedEvent] = useState(null)

  const stats = useMemo(
    () => [
      { label: 'TOTAL EVENTS', value: safetyEvents.length, accent: 'border-blue-500' },
      {
        label: 'DISTRACTED',
        value: safetyEvents.filter((event) => event.category === 'Distracted Driving').length,
        accent: 'border-emerald-500',
      },
      {
        label: 'HARSH DRIVING',
        value: safetyEvents.filter((event) => event.category === 'Harsh Driving').length,
        accent: 'border-blue-500',
      },
      {
        label: 'HIGH RISK',
        value: safetyEvents.filter((event) => event.severity === 'High').length,
        accent: 'border-red-500',
      },
      {
        label: 'PENDING',
        value: safetyEvents.filter((event) => event.status === 'Pending').length,
        accent: 'border-orange-500',
      },
      {
        label: 'CONFIRMED',
        value: safetyEvents.filter((event) => event.status === 'Confirmed').length,
        accent: 'border-emerald-500',
      },
    ],
    [],
  )

  return (
    <>
      <div className="grid grid-cols-6 gap-3">
        {stats.map((item) => (
          <section key={item.label} className={`rounded border border-slate-200 border-l-2 ${item.accent} bg-white px-3 py-3 shadow-panel`}>
            <div className="mb-1 text-[10px] font-semibold text-slate-500">{item.label}</div>
            <div className="text-[20px] font-bold leading-6 text-slate-950">{item.value}</div>
          </section>
        ))}
      </div>

      <section className="mt-4 rounded border border-slate-200 bg-white p-3 shadow-panel">
        <div className="grid grid-cols-[220px_minmax(170px,1fr)_130px_minmax(150px,1fr)_120px_120px_auto_auto] gap-2">
          <input className="filter-field" type="text" defaultValue="2026-05-14 ~ 2026-05-14" aria-label="日期范围" />
          <Select options={filters.drivers} />
          <Select options={filters.vehicles} />
          <Select options={filters.types} />
          <Select options={filters.severity} />
          <Select options={filters.status} />
          <button className="h-8 rounded bg-blue-600 px-4 text-[12px] font-semibold text-white hover:bg-blue-700" type="button">
            搜索
          </button>
          <button className="h-8 rounded border border-slate-300 bg-white px-4 text-[12px] font-semibold text-slate-700 hover:bg-slate-50" type="button">
            重置
          </button>
        </div>
      </section>

      <section className="mt-4 overflow-x-auto rounded border border-slate-200 bg-white shadow-panel">
        <table className="w-full min-w-[1320px] table-fixed border-collapse text-left">
          <colgroup>
            <col className="w-[150px]" />
            <col className="w-[145px]" />
            <col className="w-[112px]" />
            <col className="w-[175px]" />
            <col className="w-[82px]" />
            <col className="w-[96px]" />
            <col className="w-[92px]" />
            <col className="w-[96px]" />
            <col className="w-[138px]" />
            <col />
            <col className="w-[74px]" />
          </colgroup>
          <thead>
            <tr className="bg-slate-50 text-[11px] font-bold uppercase text-slate-600">
              <Th>Event ID</Th>
              <Th>Event Type</Th>
              <Th>中文名称</Th>
              <Th>Driver</Th>
              <Th>Vehicle</Th>
              <Th>Source</Th>
              <Th>Severity</Th>
              <Th>Status</Th>
              <Th>Event Time</Th>
              <Th>Location</Th>
              <Th>Action</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {safetyEvents.map((event) => (
              <tr key={event.id} className="text-[12px] hover:bg-slate-50">
                <Td className="font-semibold text-blue-700">{event.id}</Td>
                <Td>{event.eventType}</Td>
                <Td>{event.chineseName}</Td>
                <Td>{event.driver}</Td>
                <Td>{event.vehicle}</Td>
                <Td>{event.source}</Td>
                <Td><Badge value={event.severity} /></Td>
                <Td><Badge value={event.status} /></Td>
                <Td>{event.eventTime}</Td>
                <Td>{event.location}</Td>
                <Td>
                  <button
                    type="button"
                    className="rounded border border-blue-200 bg-blue-50 px-2 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-100"
                    onClick={() => setSelectedEvent(event)}
                  >
                    View
                  </button>
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <EventDrawer event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </>
  )
}

function Select({ options }) {
  return (
    <select className="filter-field" defaultValue={options[0]}>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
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
