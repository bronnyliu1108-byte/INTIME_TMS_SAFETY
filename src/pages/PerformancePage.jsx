import { useEffect, useMemo, useState } from 'react'
import DateRangePicker from '../components/DateRangePicker.jsx'
import { Card, Table, Td } from '../components/ui.jsx'

const behaviorCategories = [
  { key: 'compliance', label: '安全规范违规', color: '#60A5FA' },
  { key: 'speeding', label: '超速行为', color: '#F87171' },
  { key: 'distracted', label: '分心驾驶', color: '#FDBA74' },
  { key: 'harsh', label: '激烈驾驶', color: '#FACC15' },
  { key: 'traffic', label: '交通规则违规', color: '#5EEAD4' },
  { key: 'collisionWarning', label: '碰撞预警', color: '#C4B5FD' },
  { key: 'collision', label: '碰撞事故', color: '#B91C1C' },
]

const baseDrivers = [
  {
    driver: '张明',
    vehicle: 'T-1959',
    highRiskCount: 4,
    mainRisk: '超速行为',
    riskSummary: '超速行为较多，风险事件主要集中在晚间高速路段',
    mileage: 450.8,
    breakdown: { compliance: 1, speeding: 5, distracted: 3, harsh: 2, traffic: 1, collisionWarning: 0, collision: 0 },
  },
  {
    driver: '陈晨',
    vehicle: 'T-4699',
    highRiskCount: 3,
    mainRisk: '安全规范违规',
    riskSummary: '安全规范违规突出，相关事件持续出现',
    mileage: 386.2,
    breakdown: { compliance: 4, speeding: 1, distracted: 2, harsh: 1, traffic: 0, collisionWarning: 1, collision: 0 },
  },
  {
    driver: '王磊',
    vehicle: 'T-4562',
    highRiskCount: 2,
    mainRisk: '分心驾驶',
    riskSummary: '分心驾驶频繁，近3天事件持续增加',
    mileage: 312.5,
    breakdown: { compliance: 1, speeding: 0, distracted: 4, harsh: 1, traffic: 0, collisionWarning: 1, collision: 0 },
  },
  {
    driver: '李强',
    vehicle: 'T-2781',
    highRiskCount: 1,
    mainRisk: '分心驾驶',
    riskSummary: '分心驾驶重复出现，风险未扩大但需要持续观察',
    mileage: 240.7,
    breakdown: { compliance: 0, speeding: 1, distracted: 3, harsh: 1, traffic: 1, collisionWarning: 0, collision: 0 },
  },
  {
    driver: '赵强',
    vehicle: 'T-1548',
    highRiskCount: 1,
    mainRisk: '激烈驾驶',
    riskSummary: '激烈驾驶事件较多，急刹车行为频繁',
    mileage: 198.4,
    breakdown: { compliance: 0, speeding: 1, distracted: 0, harsh: 3, traffic: 1, collisionWarning: 0, collision: 0 },
  },
  {
    driver: '刘洋',
    vehicle: 'T-1137',
    highRiskCount: 0,
    mainRisk: '安全规范违规',
    riskSummary: '存在多次安全规范违规行为，当前未形成连续风险',
    mileage: 160.9,
    breakdown: { compliance: 2, speeding: 0, distracted: 1, harsh: 0, traffic: 0, collisionWarning: 0, collision: 0 },
  },
  {
    driver: '孙明',
    vehicle: 'T-3201',
    highRiskCount: 0,
    mainRisk: '交通规则违规',
    riskSummary: '交通规则违规偶发，近期无明显升级趋势',
    mileage: 120.3,
    breakdown: { compliance: 0, speeding: 0, distracted: 0, harsh: 0, traffic: 2, collisionWarning: 0, collision: 0 },
  },
  {
    driver: '周杰',
    vehicle: 'T-4032',
    highRiskCount: 0,
    mainRisk: '分心驾驶',
    riskSummary: '单次分心驾驶事件，当前风险水平较低',
    mileage: 80.6,
    breakdown: { compliance: 0, speeding: 0, distracted: 1, harsh: 0, traffic: 0, collisionWarning: 0, collision: 0 },
  },
]

const dailyBehaviorTrend = [
  { label: '05/02', date: '2026-05-02', compliance: 1, speeding: 2, distracted: 2, harsh: 1, traffic: 1, collisionWarning: 0, collision: 0 },
  { label: '05/03', date: '2026-05-03', compliance: 2, speeding: 1, distracted: 2, harsh: 1, traffic: 0, collisionWarning: 1, collision: 0 },
  { label: '05/04', date: '2026-05-04', compliance: 1, speeding: 2, distracted: 3, harsh: 2, traffic: 1, collisionWarning: 0, collision: 0 },
  { label: '05/05', date: '2026-05-05', compliance: 2, speeding: 3, distracted: 2, harsh: 2, traffic: 1, collisionWarning: 0, collision: 0 },
  { label: '05/06', date: '2026-05-06', compliance: 2, speeding: 2, distracted: 3, harsh: 1, traffic: 0, collisionWarning: 1, collision: 0 },
  { label: '05/07', date: '2026-05-07', compliance: 3, speeding: 3, distracted: 3, harsh: 2, traffic: 1, collisionWarning: 0, collision: 0 },
  { label: '05/08', date: '2026-05-08', compliance: 2, speeding: 4, distracted: 3, harsh: 2, traffic: 1, collisionWarning: 1, collision: 0 },
  { label: '05/09', date: '2026-05-09', compliance: 3, speeding: 2, distracted: 3, harsh: 2, traffic: 1, collisionWarning: 0, collision: 0 },
  { label: '05/10', date: '2026-05-10', compliance: 2, speeding: 3, distracted: 4, harsh: 2, traffic: 1, collisionWarning: 1, collision: 0 },
  { label: '05/11', date: '2026-05-11', compliance: 3, speeding: 2, distracted: 3, harsh: 3, traffic: 1, collisionWarning: 0, collision: 0 },
  { label: '05/12', date: '2026-05-12', compliance: 4, speeding: 4, distracted: 5, harsh: 2, traffic: 2, collisionWarning: 1, collision: 0 },
  { label: '05/13', date: '2026-05-13', compliance: 3, speeding: 4, distracted: 4, harsh: 3, traffic: 1, collisionWarning: 1, collision: 0 },
  { label: '05/14', date: '2026-05-14', compliance: 4, speeding: 6, distracted: 5, harsh: 4, traffic: 2, collisionWarning: 1, collision: 0 },
  { label: '05/15', date: '2026-05-15', compliance: 3, speeding: 5, distracted: 6, harsh: 3, traffic: 1, collisionWarning: 1, collision: 0 },
  { label: '05/16', date: '2026-05-16', compliance: 4, speeding: 5, distracted: 4, harsh: 4, traffic: 2, collisionWarning: 1, collision: 0 },
  { label: '05/17', date: '2026-05-17', compliance: 3, speeding: 6, distracted: 5, harsh: 3, traffic: 2, collisionWarning: 1, collision: 0 },
  { label: '05/18', date: '2026-05-18', compliance: 4, speeding: 7, distracted: 6, harsh: 4, traffic: 2, collisionWarning: 2, collision: 0 },
  { label: '05/19', date: '2026-05-19', compliance: 5, speeding: 7, distracted: 6, harsh: 5, traffic: 3, collisionWarning: 1, collision: 1 },
]

const msPerDay = 24 * 60 * 60 * 1000

function toDate(value) {
  return new Date(`${value}T00:00:00`)
}

function getDayCount(startDate, endDate) {
  return Math.max(1, Math.round((toDate(endDate) - toDate(startDate)) / msPerDay) + 1)
}

function getRangeScale(startDate, endDate) {
  const days = getDayCount(startDate, endDate)
  if (days <= 1) return 0.32
  if (days <= 3) return 0.55
  if (days <= 7) return 1
  return Math.min(1.75, days / 7)
}

function filterDailyTrend(startDate, endDate) {
  const filtered = dailyBehaviorTrend.filter((item) => item.date >= startDate && item.date <= endDate)
  if (filtered.length) return filtered

  const scale = getRangeScale(startDate, endDate)
  return dailyBehaviorTrend.slice(7, 14).map((item) => ({
    ...item,
    compliance: Math.max(0, Math.round(item.compliance * scale)),
    speeding: Math.max(0, Math.round(item.speeding * scale)),
    distracted: Math.max(0, Math.round(item.distracted * scale)),
    harsh: Math.max(0, Math.round(item.harsh * scale)),
    traffic: Math.max(0, Math.round(item.traffic * scale)),
    collisionWarning: Math.max(0, Math.round(item.collisionWarning * scale)),
    collision: Math.max(0, Math.round(item.collision * scale)),
  }))
}

function buildDriverRows(startDate, endDate) {
  const scale = getRangeScale(startDate, endDate)
  return baseDrivers
    .map((driver) => {
      const breakdown = Object.fromEntries(
        Object.entries(driver.breakdown).map(([key, value]) => [key, Math.max(0, Math.round(value * scale))])
      )
      const eventCount = Object.values(breakdown).reduce((sum, value) => sum + value, 0)
      const highRiskCount = Math.max(0, Math.round(driver.highRiskCount * scale))
      return {
        ...driver,
        breakdown,
        eventCount,
        highRiskCount,
        mileage: `${Math.max(8, driver.mileage * scale).toFixed(1)} mi`,
      }
    })
    .filter((driver) => driver.eventCount > 0)
}

function statusByRisk({ highRiskCount, eventCount, mainRisk }) {
  if (highRiskCount >= 3 || (eventCount >= 4 && ['分心驾驶', '超速行为', '安全规范违规'].includes(mainRisk))) return '需关注'
  if (highRiskCount >= 1 || eventCount >= 3) return '观察中'
  return '正常'
}

function buildStats(rows) {
  const current = {
    total: rows.length,
    attention: rows.filter((row) => row.status === '需关注').length,
    observing: rows.filter((row) => row.status === '观察中').length,
    normal: rows.filter((row) => row.status === '正常').length,
  }
  const previous = {
    total: Math.max(0, current.total - 1),
    attention: Math.max(0, current.attention - 2),
    observing: current.observing,
    normal: current.normal + 1,
  }
  return { current, previous }
}

function trendFor(current, previous) {
  const diff = current - previous
  if (diff > 0) return { type: 'up', symbol: '↑', value: String(diff), text: '较上一周期增加' }
  if (diff < 0) return { type: 'down', symbol: '↓', value: String(Math.abs(diff)), text: '较上一周期减少' }
  return { type: 'flat', symbol: '→', value: '0', text: '较上一周期无变化' }
}

const statusSortOrder = {
  需关注: 0,
  观察中: 1,
  正常: 2,
}

function DriverAvatar({ name, index }) {
  const colors = ['bg-blue-100 text-blue-700', 'bg-emerald-100 text-emerald-700', 'bg-orange-100 text-orange-700', 'bg-slate-200 text-slate-700']
  return (
    <div className={`flex h-10 w-10 items-center justify-center rounded-full text-[15px] font-bold ${colors[index % colors.length]}`}>
      {name.slice(0, 1)}
    </div>
  )
}

function StatusBadge({ status }) {
  const className = {
    正常: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    观察中: 'bg-orange-50 text-orange-700 ring-orange-200',
    需关注: 'bg-red-50 text-red-700 ring-red-200',
  }[status]

  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-bold ring-1 ring-inset ${className}`}>{status}</span>
}

function RiskStatCard({ title, value, description, trend, tone = 'blue', icon }) {
  const valueToneMap = {
    blue: 'text-blue-600',
    orange: 'text-orange-600',
    red: 'text-red-600',
    green: 'text-emerald-600',
  }
  const trendToneMap = {
    up: 'text-red-600',
    down: 'text-emerald-600',
    flat: 'text-slate-500',
  }

  return (
    <section className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="text-[15px] font-bold text-slate-900">{title}</div>
          <div className="mt-3 text-[13px] font-medium leading-5 text-slate-500">{description}</div>
        </div>
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <span className="text-[14px] font-bold opacity-80">{icon}</span>
        </div>
      </div>
      <div className="mt-6 flex items-end gap-3">
        <div className={`text-[42px] font-bold leading-none ${valueToneMap[tone]}`}>{value}</div>
        <div className="pb-1 text-[13px] font-medium text-slate-400">
          <span className={`${trendToneMap[trend.type]} text-[15px] font-bold`}>{trend.symbol}</span>
          <span className={`ml-1 font-semibold ${trendToneMap[trend.type]}`}>{trend.value}</span>
          <span className="ml-1">{trend.text}</span>
        </div>
      </div>
    </section>
  )
}

function StackedHorizontalBarChart({ data }) {
  const rows = data.slice(0, 5)

  return (
    <div className="px-5 py-5">
      <div className="mb-5 flex flex-wrap gap-x-4 gap-y-2 text-[12px] font-semibold text-slate-500">
        {behaviorCategories.map((category) => (
          <span key={category.key} className="inline-flex items-center gap-1.5">
            <i className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: category.color }} />
            {category.label}
          </span>
        ))}
      </div>
      <div className="space-y-4">
        {rows.map((item) => (
          <div key={item.driver} className="grid grid-cols-[72px_minmax(0,1fr)_42px] items-center gap-3 text-[14px]">
            <div className="font-bold text-slate-800">{item.driver}</div>
            <div className="flex h-5 overflow-hidden rounded-full bg-slate-100">
              {behaviorCategories.map((category) => {
                const value = item.breakdown[category.key] || 0
                if (!value) return null
                return (
                  <div
                    key={category.key}
                    className="h-full"
                    title={`${category.label}: ${value}`}
                    style={{ width: `${(value / item.eventCount) * 100}%`, backgroundColor: category.color }}
                  />
                )
              })}
            </div>
            <div className="text-right font-bold text-slate-900">{item.eventCount}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function RiskCategoryDropdown({ selectedKeys, onChange }) {
  const [open, setOpen] = useState(false)

  const toggleKey = (key) => {
    if (selectedKeys.includes(key)) {
      if (selectedKeys.length === 1) return
      onChange(selectedKeys.filter((item) => item !== key))
      return
    }
    onChange([...selectedKeys, key])
  }

  return (
    <div className="relative">
      <button
        className={`flex h-8 items-center gap-2 rounded-lg border px-3 text-[12px] font-bold text-slate-700 shadow-sm ${open ? 'border-blue-300 bg-blue-50' : 'border-slate-200 bg-white hover:bg-slate-50'}`}
        type="button"
        onClick={() => setOpen((current) => !current)}
      >
        风险类别
        <span className={`text-slate-400 transition ${open ? 'rotate-180' : ''}`}>⌄</span>
      </button>
      {open && (
        <div className="absolute right-0 top-10 z-20 w-48 rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
          {behaviorCategories.map((category) => {
            const checked = selectedKeys.includes(category.key)
            return (
              <button
                key={category.key}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-[13px] font-semibold text-slate-700 hover:bg-slate-50"
                type="button"
                onClick={() => toggleKey(category.key)}
              >
                <span className={`flex h-4 w-4 items-center justify-center rounded border text-[10px] ${checked ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 text-transparent'}`}>
                  ✓
                </span>
                <i className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: category.color }} />
                {category.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

function MultiLineTrendChart({ data, height = 260 }) {
  const totalsByCategory = useMemo(() => {
    return behaviorCategories
      .map((category) => ({
        ...category,
        total: data.reduce((sum, item) => sum + item[category.key], 0),
      }))
      .sort((a, b) => b.total - a.total)
  }, [data])
  const [selectedKeys, setSelectedKeys] = useState(() => totalsByCategory.slice(0, 4).map((category) => category.key))
  const [hover, setHover] = useState(null)

  useEffect(() => {
    setSelectedKeys(totalsByCategory.slice(0, 4).map((category) => category.key))
  }, [totalsByCategory])

  const selectedSeries = behaviorCategories.filter((category) => selectedKeys.includes(category.key))
  const width = 640
  const svgHeight = 190
  const left = 54
  const right = 18
  const top = 18
  const bottom = 34
  const chartWidth = width - left - right
  const chartHeight = svgHeight - top - bottom
  const maxValue = Math.max(...data.flatMap((item) => selectedSeries.map((series) => item[series.key])), 8)
  const yMax = Math.ceil(maxValue / 2) * 2
  const ticks = [0, Math.round(yMax * 0.25), Math.round(yMax * 0.5), Math.round(yMax * 0.75), yMax]
  const x = (index) => left + (index / (data.length - 1 || 1)) * chartWidth
  const y = (value) => top + (1 - value / yMax) * chartHeight
  const pointsFor = (key) => data.map((item, index) => `${x(index)},${y(item[key])}`).join(' ')
  const hoverItem = hover === null ? null : data[hover.index]
  const hoverSeries = hover ? selectedSeries.find((series) => series.key === hover.key) : null

  return (
    <div className="relative px-5 pb-4 pt-4" style={{ height }}>
      <div className="mb-2 flex items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] font-semibold text-slate-500">
          {selectedSeries.map((series) => (
            <span key={series.key} className="inline-flex items-center gap-1.5">
              <i className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: series.color }} />
              {series.label}
            </span>
          ))}
        </div>
        <RiskCategoryDropdown selectedKeys={selectedKeys} onChange={setSelectedKeys} />
      </div>
      <svg className="h-[190px] w-full overflow-visible" viewBox={`0 0 ${width} ${svgHeight}`} preserveAspectRatio="none">
        <text x="0" y="12" className="fill-slate-400 text-[10px] font-semibold">
          事件数
        </text>
        {ticks.map((tick) => (
          <g key={tick}>
            <text x="28" y={y(tick) + 4} textAnchor="end" className="fill-slate-400 text-[11px]">
              {tick}
            </text>
            <line x1={left} x2={width - right} y1={y(tick)} y2={y(tick)} stroke="#F1F5F9" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </g>
        ))}
        <line x1={left} x2={left} y1={top} y2={svgHeight - bottom} stroke="#CBD5E1" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1={left} x2={width - right} y1={svgHeight - bottom} y2={svgHeight - bottom} stroke="#CBD5E1" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        {selectedSeries.map((series) => (
          <polyline key={series.key} points={pointsFor(series.key)} fill="none" stroke={series.color} strokeWidth="2.8" vectorEffect="non-scaling-stroke" />
        ))}
        {data.map((item, index) => (
          <g key={item.date}>
            <rect
              x={x(index) - chartWidth / data.length / 2}
              y={top}
              width={chartWidth / data.length}
              height={chartHeight}
              fill="transparent"
              onMouseEnter={() => setHover({ index, key: selectedSeries[0]?.key })}
              onMouseLeave={() => setHover(null)}
            />
            <line x1={x(index)} x2={x(index)} y1={top} y2={svgHeight - bottom} stroke={hover?.index === index ? '#CBD5E1' : 'transparent'} strokeWidth="1" vectorEffect="non-scaling-stroke" />
            {selectedSeries.map((series) => (
              <circle
                key={series.key}
                cx={x(index)}
                cy={y(item[series.key])}
                r={hover?.index === index && hover?.key === series.key ? 5 : 3.5}
                fill={series.color}
                stroke="white"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                onMouseEnter={() => setHover({ index, key: series.key })}
              />
            ))}
            <text x={x(index)} y={svgHeight - 8} textAnchor="middle" className="fill-slate-500 text-[11px]">
              {item.label}
            </text>
          </g>
        ))}
      </svg>
      {hoverItem && hoverSeries && (
        <div
          className="pointer-events-none absolute rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] font-semibold text-slate-700 shadow-lg"
          style={{ left: `calc(${(hover.index / (data.length - 1 || 1)) * 100}% - 24px)`, top: 48 }}
        >
          <div className="font-bold text-slate-900">{hoverItem.date}</div>
          <div className="mt-1" style={{ color: hoverSeries.color }}>
            {hoverSeries.label}：{hoverItem[hoverSeries.key]}
          </div>
        </div>
      )}
    </div>
  )
}

export default function PerformancePage({ onOpenDriver }) {
  const [startDate, setStartDate] = useState('2026-05-09')
  const [endDate, setEndDate] = useState('2026-05-15')
  const [appliedRange, setAppliedRange] = useState({ startDate: '2026-05-09', endDate: '2026-05-15' })
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('全部状态')

  const handleApplyRange = (nextStartDate, nextEndDate) => {
    setStartDate(nextStartDate)
    setEndDate(nextEndDate)
    setAppliedRange({ startDate: nextStartDate, endDate: nextEndDate })
  }

  const rows = useMemo(() => {
    return buildDriverRows(appliedRange.startDate, appliedRange.endDate)
      .map((driver) => ({ ...driver, status: statusByRisk(driver) }))
  }, [appliedRange])
  const filteredRows = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return rows
      .filter((row) => {
        const matchesSearch =
          !normalizedQuery ||
          row.driver.toLowerCase().includes(normalizedQuery) ||
          row.vehicle.toLowerCase().includes(normalizedQuery)
        const matchesStatus = statusFilter === '全部状态' || row.status === statusFilter
        return matchesSearch && matchesStatus
      })
      .sort((a, b) => {
        const statusDiff = statusSortOrder[a.status] - statusSortOrder[b.status]
        if (statusDiff !== 0) return statusDiff
        return b.eventCount - a.eventCount
      })
  }, [rows, searchQuery, statusFilter])
  const behaviorTrend = useMemo(() => filterDailyTrend(appliedRange.startDate, appliedRange.endDate), [appliedRange])
  const { current, previous } = useMemo(() => buildStats(rows), [rows])
  const stats = [
    {
      title: '总司机数',
      value: current.total,
      tone: 'blue',
      icon: '人',
      description: '当前时间范围内活跃司机数',
      trend: trendFor(current.total, previous.total),
    },
    {
      title: '需关注司机',
      value: current.attention,
      tone: 'red',
      icon: '!',
      description: '达到风险预警阈值司机数',
      trend: trendFor(current.attention, previous.attention),
    },
    {
      title: '观察中司机',
      value: current.observing,
      tone: 'orange',
      icon: '!',
      description: '存在风险行为司机数',
      trend: trendFor(current.observing, previous.observing),
    },
    {
      title: '正常司机',
      value: current.normal,
      tone: 'green',
      icon: '✓',
      description: '无异常风险行为司机数',
      trend: trendFor(current.normal, previous.normal),
    },
  ]

  return (
    <div className="space-y-6">
      <Card className="p-4">
        <div className="flex h-10 items-center gap-2">
          <DateRangePicker startDate={startDate} endDate={endDate} onApplyRange={handleApplyRange} />
        </div>
      </Card>

      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat) => (
          <RiskStatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-[0.9fr_1.1fr] gap-5">
        <Card title="高风险司机风险行为分布">
          <StackedHorizontalBarChart data={[...rows].sort((a, b) => b.eventCount - a.eventCount)} />
        </Card>
        <Card title="风险行为趋势">
          <MultiLineTrendChart data={behaviorTrend} height={260} />
        </Card>
      </div>

      <Card title="司机风险事件列表">
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-5 py-4">
          <input
            className="h-10 w-[340px] rounded-lg border border-slate-300 bg-white px-3 text-[14px] font-semibold text-slate-700 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="搜索司机姓名或车辆编号"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
          <select
            className="h-10 w-[150px] rounded-lg border border-slate-300 bg-white px-3 text-[14px] font-semibold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option>全部状态</option>
            <option>需关注</option>
            <option>观察中</option>
            <option>正常</option>
          </select>
        </div>
        <Table
          columns={[
            { label: '司机', width: 220 },
            { label: '车辆', width: 140 },
            { label: '总事件数', width: 130 },
            { label: '高风险事件数', width: 150 },
            { label: '驾驶距离', width: 150 },
            { label: '状态', width: 150 },
          ]}
          rows={filteredRows}
          minWidth="940px"
          renderRow={(row, index) => (
            <tr
              key={`${row.driver}-${row.vehicle}`}
              className="cursor-pointer transition hover:bg-slate-50"
              role="button"
              tabIndex={0}
              onClick={() => onOpenDriver(row)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') onOpenDriver(row)
              }}
            >
              <Td>
                <div className="flex items-center gap-3">
                  <DriverAvatar name={row.driver} index={index} />
                  <div className="font-bold text-slate-950">{row.driver}</div>
                </div>
              </Td>
              <Td>{row.vehicle}</Td>
              <Td className="font-semibold text-slate-900">{row.eventCount}</Td>
              <Td className="font-semibold text-slate-900">{row.highRiskCount}</Td>
              <Td>{row.mileage}</Td>
              <td className="h-[72px] px-4 py-3 align-middle">
                <StatusBadge status={row.status} />
              </td>
            </tr>
          )}
        />

        <div className="flex justify-end gap-2 border-t border-slate-100 px-5 py-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <button key={item} className={`h-9 w-9 rounded-md text-[14px] ${item === 1 ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-600'}`} type="button">
              {item}
            </button>
          ))}
        </div>
      </Card>
    </div>
  )
}
