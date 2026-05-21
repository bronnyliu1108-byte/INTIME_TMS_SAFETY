import { useEffect, useState } from 'react'

const demoToday = '2026-05-15'
const msPerDay = 24 * 60 * 60 * 1000

function formatDate(date) {
  return date.toISOString().slice(0, 10)
}

function shiftDate(value, days) {
  const date = new Date(`${value}T00:00:00`)
  date.setDate(date.getDate() + days)
  return formatDate(date)
}

function getPresetForRange(startDate, endDate) {
  if (startDate === demoToday && endDate === demoToday) return 'today'
  if (startDate === shiftDate(demoToday, -6) && endDate === demoToday) return '7d'
  if (startDate === shiftDate(demoToday, -29) && endDate === demoToday) return '30d'
  return null
}

export default function DateRangePicker({ startDate, endDate, onApplyRange, align = 'left' }) {
  const [open, setOpen] = useState(false)
  const [draftStartDate, setDraftStartDate] = useState(startDate)
  const [draftEndDate, setDraftEndDate] = useState(endDate)
  const [activePreset, setActivePreset] = useState('7d')

  useEffect(() => {
    setDraftStartDate(startDate)
    setDraftEndDate(endDate)
    setActivePreset(getPresetForRange(startDate, endDate))
  }, [startDate, endDate])

  const presetButtonClass = (preset) => (
    activePreset === preset
      ? 'border-blue-300 bg-blue-50 text-blue-700'
      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
  )

  const applyShortcut = (type) => {
    if (type === 'today') {
      setDraftStartDate(demoToday)
      setDraftEndDate(demoToday)
      setActivePreset('today')
      return
    }
    if (type === '30days') {
      setDraftStartDate(shiftDate(demoToday, -29))
      setDraftEndDate(demoToday)
      setActivePreset('30d')
      return
    }
    setDraftStartDate(shiftDate(demoToday, -6))
    setDraftEndDate(demoToday)
    setActivePreset('7d')
  }

  const applyRange = () => {
    onApplyRange(draftStartDate, draftEndDate)
    setOpen(false)
  }

  const cancelRange = () => {
    setDraftStartDate(startDate)
    setDraftEndDate(endDate)
    setActivePreset(getPresetForRange(startDate, endDate))
    setOpen(false)
  }

  return (
    <div className="relative">
      <button
        className={`flex h-10 w-[260px] cursor-pointer items-center justify-between rounded-lg border bg-white px-3 text-[14px] font-semibold text-slate-700 shadow-sm transition ${
          open ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-100' : 'border-slate-300 hover:border-blue-300 hover:bg-slate-50 active:bg-blue-50'
        }`}
        type="button"
        onClick={() => setOpen((current) => !current)}
      >
        <span className="flex min-w-0 items-center gap-2">
          <svg className="h-4 w-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <path d="M3 10h18" />
            <path d="M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
          </svg>
          <span className="truncate">{startDate} ~ {endDate}</span>
        </span>
        <svg className={`h-4 w-4 text-slate-500 transition ${open ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className={`absolute top-12 z-30 w-[320px] rounded-xl border border-slate-200 bg-white p-4 shadow-lg ${align === 'right' ? 'right-0' : 'left-0'}`}>
          <div className="mb-3 text-[13px] font-semibold text-slate-600">选择日期范围</div>
          <div className="mb-3 flex gap-2">
            <button className={`rounded-lg border px-3 py-2 text-[13px] font-bold ${presetButtonClass('today')}`} type="button" onClick={() => applyShortcut('today')}>
              今天
            </button>
            <button className={`rounded-lg border px-3 py-2 text-[13px] font-bold ${presetButtonClass('7d')}`} type="button" onClick={() => applyShortcut('7days')}>
              近7天
            </button>
            <button className={`rounded-lg border px-3 py-2 text-[13px] font-bold ${presetButtonClass('30d')}`} type="button" onClick={() => applyShortcut('30days')}>
              近30天
            </button>
          </div>
          <div className="space-y-3">
            <label className="block text-[13px] font-semibold text-slate-600">
              开始日期
              <input className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" type="date" value={draftStartDate} onChange={(event) => { setDraftStartDate(event.target.value); setActivePreset(null) }} />
            </label>
            <label className="block text-[13px] font-semibold text-slate-600">
              结束日期
              <input className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" type="date" value={draftEndDate} onChange={(event) => { setDraftEndDate(event.target.value); setActivePreset(null) }} />
            </label>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <button className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-[13px] font-bold text-slate-700 hover:bg-slate-50" type="button" onClick={cancelRange}>
              取消
            </button>
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-[13px] font-bold text-white hover:bg-blue-700" type="button" onClick={applyRange}>
              确定
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
