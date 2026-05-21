import { useMemo, useState } from 'react'
import DateRangePicker from '../components/DateRangePicker.jsx'
import { Card } from '../components/ui.jsx'
import { safetyEvents } from '../data/mockData.js'

const statusText = { Pending: '待处理', Confirmed: '成立', Ignored: '不成立' }
const severityText = { High: '高风险', Medium: '中风险', Low: '低风险' }
const severityShortText = { High: '高', Medium: '中', Low: '低' }

const tabs = [
  { key: 'Pending', label: '待处理' },
  { key: 'all', label: '总事件' },
  { key: 'Confirmed', label: '成立' },
  { key: 'Ignored', label: '不成立' },
]

function VideoThumb({ index }) {
  const road = index % 2 === 0
  return (
    <div className={`relative h-12 w-[84px] overflow-hidden rounded-md ${road ? 'bg-slate-700' : 'bg-slate-800'}`}>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-slate-600" />
      <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-white/60" />
      {!road && <div className="absolute bottom-1 left-3 h-5 w-8 rounded-t-full bg-slate-900" />}
      <div className="absolute left-1/2 top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[10px] text-slate-700 shadow">
        ▶
      </div>
    </div>
  )
}

function CompactBadge({ children, tone }) {
  const toneClass = {
    High: 'bg-red-50 text-red-700 ring-red-200',
    Medium: 'bg-orange-50 text-orange-700 ring-orange-200',
    Low: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    Pending: 'bg-orange-50 text-orange-700 ring-orange-200',
    Confirmed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    Ignored: 'bg-slate-100 text-slate-500 ring-slate-200',
  }

  return (
    <span className={`inline-flex w-fit items-center rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${toneClass[tone] || 'bg-slate-100 text-slate-600 ring-slate-200'}`}>
      {children}
    </span>
  )
}

const msPerDay = 24 * 60 * 60 * 1000

function formatDate(date) {
  return date.toISOString().slice(0, 10)
}

function shiftDate(value, days) {
  const date = new Date(`${value}T00:00:00`)
  date.setDate(date.getDate() + days)
  return formatDate(date)
}

function buildDateList(startDate, endDate) {
  const dates = []
  for (let current = new Date(`${startDate}T00:00:00`); current <= new Date(`${endDate}T00:00:00`); current = new Date(current.getTime() + msPerDay)) {
    dates.push(formatDate(current))
  }
  return dates
}

function eventDateByIndex(index) {
  return shiftDate('2026-05-15', -(index % 30))
}

function getEventDate(event) {
  return event.eventDate || event.eventTime.slice(0, 10)
}

function buildBehaviorDistribution(events) {
  const categories = [
    { label: '分心驾驶', stroke: '#2563eb' },
    { label: '安全规范违规', stroke: '#22c55e' },
    { label: '激烈驾驶', stroke: '#f97316' },
    { label: '超速', stroke: '#ef4444' },
    { label: '碰撞事故', stroke: '#be123c' },
    { label: '交通标志与信号', stroke: '#8b5cf6' },
  ]
  return categories
    .map((item, index) => ({
      ...item,
      value: events.filter((event) => event.category === item.label).length,
      change: [12, -4, 8, 3, -6, 5][index],
    }))
    .filter((item) => item.value > 0)
}

function buildRiskTrend(events, startDate, endDate) {
  const highSeries = [2, 1, 4, 6, 3, 5, 7, 4, 6, 8, 5, 7, 9, 6, 4, 7, 10, 8, 6, 9, 11, 7, 5, 8, 12, 9, 7, 10, 8, 12]
  const mediumSeries = [5, 4, 7, 9, 5, 8, 10, 6, 8, 11, 7, 9, 12, 8, 6, 9, 13, 10, 8, 12, 14, 9, 7, 11, 15, 12, 9, 13, 10, 14]
  const lowSeries = [3, 2, 3, 4, 2, 3, 4, 3, 5, 4, 3, 4, 5, 3, 4, 5, 6, 4, 3, 5, 6, 4, 3, 5, 7, 5, 4, 6, 5, 6]

  return buildDateList(startDate, endDate).map((date, index) => {
    const dayEvents = events.filter((event) => getEventDate(event) === date)
    const sequenceIndex = Math.abs(Math.floor((new Date(`${date}T00:00:00`) - new Date('2026-04-16T00:00:00')) / msPerDay)) % highSeries.length
    const activityBoost = Math.min(2, dayEvents.length)
    return {
      date: date.slice(5),
      high: highSeries[sequenceIndex] + Math.min(1, dayEvents.filter((event) => event.severity === 'High').length),
      medium: mediumSeries[sequenceIndex] + activityBoost,
      low: lowSeries[sequenceIndex] + Math.min(1, dayEvents.filter((event) => event.severity === 'Low').length),
      previousHigh: Math.max(1, Math.round(highSeries[(sequenceIndex + highSeries.length - 7) % highSeries.length] * 0.92)),
    }
  })
}

function DonutChart({ data }) {
  const [hoveredItem, setHoveredItem] = useState(null)
  const total = data.reduce((sum, item) => sum + item.value, 0)
  let offset = 25

  if (!total) {
    return (
      <div className="flex min-h-[260px] items-center justify-center text-[14px] font-semibold text-slate-500">
        当前日期范围暂无风险行为
      </div>
    )
  }

  return (
    <div className="relative grid min-h-[292px] grid-cols-[270px_minmax(0,1fr)] items-center gap-5 px-5 py-5">
      <div className="relative flex items-center justify-center">
        <svg className="h-[232px] w-[232px] -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="41" fill="none" stroke="#f1f5f9" strokeWidth="19" />
          {data.map((item) => {
            const length = (item.value / total) * 258
            const segment = (
              <circle
                key={item.label}
                cx="60"
                cy="60"
                r="41"
                fill="none"
                stroke={item.stroke}
                strokeDasharray={`${length} ${258 - length}`}
                strokeDashoffset={offset}
                strokeLinecap="round"
                strokeWidth="19"
                className="cursor-pointer transition-opacity hover:opacity-80"
                onMouseEnter={() => setHoveredItem(item)}
                onMouseLeave={() => setHoveredItem(null)}
              />
            )
            offset -= length
            return segment
          })}
        </svg>
        <div className="absolute text-center">
          <div className="text-[14px] font-semibold text-slate-500">总事件数</div>
          <div className="mt-1 text-[38px] font-bold leading-none text-slate-950">{total}</div>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-100 bg-slate-50/50">
        {data.map((item) => (
          <div
            key={item.label}
            className="grid cursor-default grid-cols-[1fr_42px_48px] items-center gap-2 border-b border-slate-100 px-3 py-3 text-[14px] last:border-b-0 hover:bg-white"
            onMouseEnter={() => setHoveredItem(item)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.stroke }} />
              <span className="truncate font-medium text-slate-700">{item.label}</span>
            </div>
            <span className="text-right text-[16px] font-semibold text-slate-900">{item.value}</span>
            <span className="text-right text-[14px] font-semibold text-slate-500">{Math.round((item.value / total) * 100)}%</span>
          </div>
        ))}
      </div>

      {hoveredItem && (
        <div className="pointer-events-none absolute right-5 top-5 z-10 w-44 rounded-xl border border-slate-200 bg-white px-3 py-3 text-[12px] font-semibold text-slate-600 shadow-lg">
          <div className="text-[13px] font-bold text-slate-950">{hoveredItem.label}</div>
          <div className="mt-2">{hoveredItem.value} 次</div>
          <div className="mt-1">占比 {Math.round((hoveredItem.value / total) * 100)}%</div>
          <div className={`mt-1 ${hoveredItem.change >= 0 ? 'text-red-600' : 'text-emerald-600'}`}>
            较上一周期 {hoveredItem.change >= 0 ? '+' : ''}{hoveredItem.change}%
          </div>
        </div>
      )}
    </div>
  )
}

function StackedAreaChart({ data }) {
  const [hoverIndex, setHoverIndex] = useState(null)
  const width = 680
  const height = 178
  const left = 38
  const right = 10
  const top = 12
  const bottom = 34
  const chartWidth = width - left - right
  const chartHeight = height - top - bottom
  const totals = data.map((item) => item.high + item.medium + item.low)
  const maxY = Math.max(5, Math.ceil(Math.max(...totals) / 5) * 5)
  const yTicks = [0, Math.round(maxY * 0.25), Math.round(maxY * 0.5), Math.round(maxY * 0.75), maxY]
  const y = (value) => top + (1 - value / maxY) * chartHeight
  const slotWidth = chartWidth / Math.max(1, data.length)
  const barWidth = Math.min(24, Math.max(10, slotWidth * 0.58))
  const barX = (index) => left + index * slotWidth + (slotWidth - barWidth) / 2
  const labelX = (index) => left + index * slotWidth + slotWidth / 2
  const highTotal = data.reduce((sum, item) => sum + item.high, 0)
  const previousHighTotal = data.reduce((sum, item) => sum + (item.previousHigh || 0), 0)
  const highChange = previousHighTotal ? Math.round(((highTotal - previousHighTotal) / previousHighTotal) * 100) : highTotal ? 100 : 0
  const tickIndexes = data.length > 10
    ? Array.from(new Set([0, Math.floor((data.length - 1) * 0.25), Math.floor((data.length - 1) * 0.5), Math.floor((data.length - 1) * 0.75), data.length - 1]))
    : data.map((_, index) => index)
  const hoverItem = hoverIndex === null ? null : data[hoverIndex]
  const hoverTotal = hoverItem ? hoverItem.high + hoverItem.medium + hoverItem.low : 0

  return (
    <div className="min-h-[260px] px-5 py-5">
      <div className="mb-3 flex items-center justify-between gap-4">
        <div>
          <div className="text-[13px] font-semibold text-slate-500">高风险事件</div>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-[24px] font-bold leading-none text-slate-950">{highTotal}</span>
            <span className={`text-[13px] font-bold ${highChange >= 0 ? 'text-red-600' : 'text-emerald-600'}`}>
              {highChange >= 0 ? '↑' : '↓'} 较上一周期 {highChange >= 0 ? '+' : ''}{highChange}%
            </span>
          </div>
        </div>
        <div className="flex justify-end gap-5 text-[13px] font-semibold text-slate-600">
          <Legend color="#ef4444" label="高风险" />
          <Legend color="#f97316" label="中风险" />
          <Legend color="#22c55e" label="低风险" />
        </div>
      </div>

      <div className="relative">
      <svg className="h-[178px] w-full overflow-visible" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        {yTicks.map((tick) => (
          <g key={tick}>
            <text x="0" y={y(tick) + 4} className="fill-slate-400 text-[10px]">
              {tick}
            </text>
            <line x1={left} x2={width - right} y1={y(tick)} y2={y(tick)} stroke="#e2e8f0" strokeWidth="1" />
          </g>
        ))}
        <line x1={left} x2={left} y1={top} y2={height - bottom} stroke="#cbd5e1" strokeWidth="1" />
        <line x1={left} x2={width - right} y1={height - bottom} y2={height - bottom} stroke="#cbd5e1" strokeWidth="1" />
        {data.map((item, index) => {
          const lowHeight = height - bottom - y(item.low)
          const mediumHeight = y(item.low) - y(item.low + item.medium)
          const highHeight = y(item.low + item.medium) - y(item.low + item.medium + item.high)
          return (
            <g key={item.date} className="cursor-pointer" onMouseEnter={() => setHoverIndex(index)} onMouseLeave={() => setHoverIndex(null)}>
              <rect x={barX(index)} y={top} width={barWidth} height={chartHeight} fill="transparent" />
              <rect x={barX(index)} y={y(item.low)} width={barWidth} height={lowHeight} rx="3" fill="#22c55e" opacity="0.78" />
              <rect x={barX(index)} y={y(item.low + item.medium)} width={barWidth} height={mediumHeight} fill="#f97316" opacity="0.84" />
              <rect x={barX(index)} y={y(item.low + item.medium + item.high)} width={barWidth} height={highHeight} rx="3" fill="#ef4444" opacity="0.9" />
            </g>
          )
        })}
        {tickIndexes.map((index) => (
          <text key={data[index].date} x={labelX(index)} y={height - 8} textAnchor="middle" className="fill-slate-500 text-[11px]">
            {data[index].date}
          </text>
        ))}
      </svg>
      {hoverItem && (
        <div className="pointer-events-none absolute top-3 z-10 w-40 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12px] font-semibold text-slate-600 shadow-lg" style={{ left: `min(calc(${(hoverIndex / Math.max(1, data.length - 1)) * 100}% + 8px), calc(100% - 170px))` }}>
          <div className="text-[13px] font-bold text-slate-950">{hoverItem.date}</div>
          <div className="mt-2 text-red-600">高风险：{hoverItem.high}</div>
          <div className="mt-1 text-orange-600">中风险：{hoverItem.medium}</div>
          <div className="mt-1 text-emerald-600">低风险：{hoverItem.low}</div>
          <div className="mt-1 text-slate-800">总事件：{hoverTotal}</div>
        </div>
      )}
      </div>
    </div>
  )
}

function Legend({ color, label }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  )
}

function SelectField({ value, onChange, options }) {
  return (
    <select className="filter-field" value={value} onChange={(event) => onChange(event.target.value)}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

export default function InboxPage({ onOpenEvent }) {
  const [startDate, setStartDate] = useState('2026-04-16')
  const [endDate, setEndDate] = useState('2026-05-15')
  const [appliedRange, setAppliedRange] = useState({ startDate: '2026-04-16', endDate: '2026-05-15' })
  const [activeTab, setActiveTab] = useState('Pending')
  const [driverFilter, setDriverFilter] = useState('all')
  const [vehicleFilter, setVehicleFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [pageSize, setPageSize] = useState('10')

  const datedEvents = useMemo(() => {
    return safetyEvents.map((event, index) => {
      const eventDate = eventDateByIndex(index)
      return {
        ...event,
        eventDate,
        eventTime: `${eventDate} ${event.eventTime.slice(11)}`,
      }
    })
  }, [])

  const appliedEvents = useMemo(() => {
    return datedEvents.filter((event) => event.eventDate >= appliedRange.startDate && event.eventDate <= appliedRange.endDate)
  }, [appliedRange, datedEvents])

  const behaviorDistribution = useMemo(() => buildBehaviorDistribution(appliedEvents), [appliedEvents])
  const riskTrendData = useMemo(() => buildRiskTrend(appliedEvents, appliedRange.startDate, appliedRange.endDate), [appliedEvents, appliedRange])

  const driverOptions = useMemo(
    () => [
      { label: '全部司机', value: 'all' },
      ...Array.from(new Set(datedEvents.map((event) => event.driver))).map((driver) => ({
        label: driver,
        value: driver,
      })),
    ],
    [datedEvents],
  )
  const vehicleOptions = useMemo(
    () => [
      { label: '全部车辆', value: 'all' },
      ...Array.from(new Set(datedEvents.map((event) => event.vehicle))).map((vehicle) => ({
        label: vehicle,
        value: vehicle,
      })),
    ],
    [datedEvents],
  )
  const typeOptions = useMemo(
    () => [
      { label: '全部事件类型', value: 'all' },
      ...Array.from(new Set(datedEvents.map((event) => event.chineseName))).map((type) => ({
        label: type,
        value: type,
      })),
    ],
    [datedEvents],
  )

  const tabCounts = useMemo(
    () => ({
      all: appliedEvents.length,
      Pending: appliedEvents.filter((event) => event.status === 'Pending').length,
      Confirmed: appliedEvents.filter((event) => event.status === 'Confirmed').length,
      Ignored: appliedEvents.filter((event) => event.status === 'Ignored').length,
    }),
    [appliedEvents],
  )

  const rows = useMemo(() => {
    return appliedEvents
      .filter((event) => activeTab === 'all' || event.status === activeTab)
      .filter((event) => driverFilter === 'all' || event.driver === driverFilter)
      .filter((event) => vehicleFilter === 'all' || event.vehicle === vehicleFilter)
      .filter((event) => typeFilter === 'all' || event.chineseName === typeFilter)
      .sort((left, right) => new Date(right.eventTime) - new Date(left.eventTime))
  }, [activeTab, appliedEvents, driverFilter, typeFilter, vehicleFilter])

  return (
    <div className="space-y-4">
      <div className="flex h-10 items-center gap-2">
        <DateRangePicker startDate={startDate} endDate={endDate} onApplyRange={(nextStart, nextEnd) => { setStartDate(nextStart); setEndDate(nextEnd); setAppliedRange({ startDate: nextStart, endDate: nextEnd }) }} />
      </div>

      <div className="grid grid-cols-2 gap-5">
        <Card title="风险行为占比">
          <DonutChart data={behaviorDistribution} />
        </Card>
        <Card title="风险等级趋势">
          <StackedAreaChart data={riskTrendData} />
        </Card>
      </div>

      <Card
        title="事件行为列表"
        action={<span className="text-[14px] text-slate-500">按时间倒序 · 共 {rows.length} 条</span>}
      >
        <div className="border-b border-slate-100 px-5 pt-4">
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                className={`rounded-t-lg px-4 py-3 text-[15px] font-semibold ${
                  activeTab === tab.key
                    ? 'border-b-2 border-blue-600 bg-blue-50 text-blue-700'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
                type="button"
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label} <span className="ml-1">{tabCounts[tab.key]}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 py-4">
            <SelectField value={driverFilter} onChange={setDriverFilter} options={driverOptions} />
            <SelectField value={vehicleFilter} onChange={setVehicleFilter} options={vehicleOptions} />
            <SelectField value={typeFilter} onChange={setTypeFilter} options={typeOptions} />
          </div>
        </div>

        <div className="grid grid-cols-[2.2fr_1fr_1fr_0.9fr_1fr_minmax(160px,1.2fr)] gap-4 bg-slate-50 px-5 py-3 text-left text-[14px] font-semibold text-slate-500">
          <div>事件信息</div>
          <div>司机</div>
          <div>车辆</div>
          <div>风险等级</div>
          <div>状态</div>
          <div>发生时间</div>
        </div>

        <div className="divide-y divide-slate-100">
          {rows.slice(0, 5).map((event, index) => (
            <button
              key={event.id}
              className="grid w-full cursor-pointer grid-cols-[2.2fr_1fr_1fr_0.9fr_1fr_minmax(160px,1.2fr)] items-center gap-4 px-5 py-3.5 text-left hover:bg-blue-50/50"
              type="button"
              onClick={() => onOpenEvent(event)}
            >
              <div className="flex min-w-0 items-center gap-3">
                <VideoThumb index={index} />
                <div className="min-w-0">
                  <div className="truncate text-[16px] font-bold text-slate-950">{event.chineseName}</div>
                </div>
              </div>
              <div className="text-[15px] font-semibold text-slate-950">{event.driver}</div>
              <div className="text-[15px] text-slate-700">{event.vehicle}</div>
              <CompactBadge tone={event.severity}>{severityText[event.severity]}</CompactBadge>
              <CompactBadge tone={event.status}>{statusText[event.status]}</CompactBadge>
              <div className="min-w-[160px] text-[15px] text-slate-700">{event.eventTime}</div>
            </button>
          ))}

          {!rows.length && (
            <div className="px-5 py-12 text-center text-[15px] text-slate-500">
              当前筛选条件下暂无事件
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2 text-[14px] font-semibold text-slate-600">
            <span>每页显示：</span>
            <select
              className="h-8 rounded-md border border-slate-300 bg-white px-3 text-[14px] font-semibold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              value={pageSize}
              onChange={(event) => setPageSize(event.target.value)}
            >
              <option value="10">10</option>
              <option value="30">30</option>
              <option value="50">50</option>
            </select>
          </div>

          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((item) => (
              <button key={item} className={`h-9 w-9 rounded-md text-[14px] ${item === 1 ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-600'}`} type="button">
                {item}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
