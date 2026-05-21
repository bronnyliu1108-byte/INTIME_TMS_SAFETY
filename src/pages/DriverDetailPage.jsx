import { useEffect, useMemo, useState } from 'react'
import DateRangePicker from '../components/DateRangePicker.jsx'
import { Card, Table, Td } from '../components/ui.jsx'
import EventDetailPage from './EventDetailPage.jsx'

const riskCategories = [
  { key: 'compliance', label: '安全规范违规', color: '#60A5FA' },
  { key: 'speeding', label: '超速', color: '#F87171' },
  { key: 'distracted', label: '分心驾驶', color: '#FDBA74' },
  { key: 'harsh', label: '激烈驾驶', color: '#FACC15' },
  { key: 'traffic', label: '交通标志与信号', color: '#5EEAD4' },
  { key: 'collisionRisk', label: '碰撞风险', color: '#C4B5FD' },
  { key: 'collision', label: '碰撞事故', color: '#B91C1C' },
]

const fallbackDriver = {
  driver: '陈晨',
  vehicle: 'T-4699',
  mileage: '386.2 mi',
  status: '需关注',
}

const dailyRiskTrend = [
  { date: '2026-05-09', label: '05/09', compliance: 2, speeding: 1, distracted: 1, harsh: 0, traffic: 0, collisionRisk: 0, collision: 0 },
  { date: '2026-05-10', label: '05/10', compliance: 1, speeding: 0, distracted: 2, harsh: 1, traffic: 0, collisionRisk: 1, collision: 0 },
  { date: '2026-05-11', label: '05/11', compliance: 2, speeding: 1, distracted: 1, harsh: 0, traffic: 1, collisionRisk: 0, collision: 0 },
  { date: '2026-05-12', label: '05/12', compliance: 3, speeding: 1, distracted: 2, harsh: 1, traffic: 0, collisionRisk: 1, collision: 0 },
  { date: '2026-05-13', label: '05/13', compliance: 1, speeding: 2, distracted: 1, harsh: 2, traffic: 0, collisionRisk: 0, collision: 0 },
  { date: '2026-05-14', label: '05/14', compliance: 3, speeding: 1, distracted: 2, harsh: 1, traffic: 1, collisionRisk: 1, collision: 0 },
  { date: '2026-05-15', label: '05/15', compliance: 4, speeding: 1, distracted: 2, harsh: 1, traffic: 0, collisionRisk: 1, collision: 0 },
]

const eventRecords = [
  { id: 'SE-20260515-028', date: '2026-05-15', time: '2026-05-15 20:57', eventType: '未系安全带', category: '安全规范违规', categoryKey: 'compliance', severity: 'High', status: '待处理' },
  { id: 'SE-20260515-026', date: '2026-05-15', time: '2026-05-15 19:55', eventType: '注意力不集中驾驶', category: '分心驾驶', categoryKey: 'distracted', severity: 'Medium', status: '已成立' },
  { id: 'SE-20260515-021', date: '2026-05-15', time: '2026-05-15 18:42', eventType: '使用手机', category: '分心驾驶', categoryKey: 'distracted', severity: 'Medium', status: '已成立' },
  { id: 'SE-20260514-019', date: '2026-05-14', time: '2026-05-14 21:20', eventType: '碰撞预警', category: '碰撞风险', categoryKey: 'collisionRisk', severity: 'High', status: '待处理' },
  { id: 'SE-20260514-014', date: '2026-05-14', time: '2026-05-14 16:20', eventType: '严重超速', category: '超速', categoryKey: 'speeding', severity: 'High', status: '待处理' },
  { id: 'SE-20260513-011', date: '2026-05-13', time: '2026-05-13 11:08', eventType: '急刹车', category: '激烈驾驶', categoryKey: 'harsh', severity: 'Medium', status: '不成立' },
  { id: 'SE-20260512-009', date: '2026-05-12', time: '2026-05-12 21:15', eventType: '未系安全带', category: '安全规范违规', categoryKey: 'compliance', severity: 'High', status: '已成立' },
  { id: 'SE-20260512-006', date: '2026-05-12', time: '2026-05-12 17:30', eventType: '未完全停车', category: '交通标志与信号', categoryKey: 'traffic', severity: 'Low', status: '不成立' },
  { id: 'SE-20260511-004', date: '2026-05-11', time: '2026-05-11 14:12', eventType: '摄像头遮挡', category: '安全规范违规', categoryKey: 'compliance', severity: 'Medium', status: '已成立' },
  { id: 'SE-20260510-003', date: '2026-05-10', time: '2026-05-10 09:48', eventType: '疑似疲劳驾驶', category: '分心驾驶', categoryKey: 'distracted', severity: 'Medium', status: '待处理' },
  { id: 'SE-20260509-001', date: '2026-05-09', time: '2026-05-09 08:16', eventType: '未系安全带', category: '安全规范违规', categoryKey: 'compliance', severity: 'High', status: '已成立' },
]

const msPerDay = 24 * 60 * 60 * 1000

function toDate(value) {
  return new Date(`${value}T00:00:00`)
}

function getDayCount(startDate, endDate) {
  return Math.max(1, Math.round((toDate(endDate) - toDate(startDate)) / msPerDay) + 1)
}

function getStatusByEvents(totalEvents, highRiskEvents) {
  if (highRiskEvents >= 4 || totalEvents >= 10) return '需关注'
  if (highRiskEvents >= 1 || totalEvents >= 4) return '观察中'
  return '正常'
}

function getRiskSummary(status, mainCategory) {
  if (status === '需关注') {
    return `近3天${mainCategory}事件明显增加，风险主要集中在夜间配送阶段。建议持续观察驾驶规范行为。`
  }
  if (status === '观察中') {
    return `近期${mainCategory}事件重复出现，但尚未形成持续高风险。建议关注后续驾驶行为变化。`
  }
  return '当前时间范围内无明显异常风险行为，整体驾驶表现保持稳定。'
}

function getSeverityLabel(severity) {
  return { High: '高风险', Medium: '中风险', Low: '低风险' }[severity]
}

function getSeverityClass(severity) {
  return {
    High: 'bg-red-50 text-red-700 ring-red-200',
    Medium: 'bg-orange-50 text-orange-700 ring-orange-200',
    Low: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  }[severity]
}

function getStatusClass(status) {
  return {
    需关注: 'bg-red-50 text-red-700 ring-red-200',
    观察中: 'bg-orange-50 text-orange-700 ring-orange-200',
    正常: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  }[status]
}

function buildDetailEvent(row, activeDriver) {
  return {
    ...row,
    chineseName: row.eventType,
    driver: activeDriver.driver,
    vehicle: activeDriver.vehicle,
    eventTime: row.time,
    location: 'I-65 N, Indianapolis, IN',
  }
}

function DriverMetric({ label, value, trend, tone = 'slate', muted = false }) {
  const toneClass = {
    blue: 'text-blue-600',
    red: 'text-red-600',
    slate: 'text-slate-950',
  }[tone]

  return (
    <div className="min-w-0">
      <div className="text-[12px] font-bold text-slate-500">{label}</div>
      <div className={`mt-2 truncate font-bold leading-none ${muted ? 'text-[23px]' : 'text-[27px]'} ${toneClass}`}>{value}</div>
      {!muted && (
        <div className="mt-2 text-[14px] font-semibold text-slate-400">
          <span className={`text-[16px] font-bold ${trend > 0 ? 'text-red-600' : trend < 0 ? 'text-emerald-600' : 'text-slate-400'}`}>
            {trend > 0 ? `↑${trend}` : trend < 0 ? `↓${Math.abs(trend)}` : '→0'}
          </span>
          <span className="ml-1">较上一周期</span>
        </div>
      )}
    </div>
  )
}

function RiskCategoryDropdown({ selectedKey, onChange }) {
  const [open, setOpen] = useState(false)
  const selectKey = (key) => {
    onChange(key)
    setOpen(false)
  }

  return (
    <div className="relative">
      <button className="flex h-8 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-[12px] font-bold text-slate-700 shadow-sm hover:bg-slate-50" type="button" onClick={() => setOpen((current) => !current)}>
        风险类别 <span className={`text-slate-400 transition ${open ? 'rotate-180' : ''}`}>⌄</span>
      </button>
      {open && (
        <div className="absolute right-0 top-10 z-20 w-52 rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
          {riskCategories.map((category) => {
            const checked = selectedKey === category.key
            return (
              <button key={category.key} className="flex w-full items-center gap-2 px-3 py-2 text-left text-[13px] font-semibold text-slate-700 hover:bg-slate-50" type="button" onClick={() => selectKey(category.key)}>
                <span className={`flex h-4 w-4 items-center justify-center rounded border text-[10px] ${checked ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 text-transparent'}`}>✓</span>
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

function MultiLineRiskChart({ data }) {
  const totals = useMemo(() => {
    return riskCategories
      .map((category) => ({ ...category, total: data.reduce((sum, item) => sum + item[category.key], 0) }))
      .sort((a, b) => b.total - a.total)
  }, [data])
  const [selectedKey, setSelectedKey] = useState(() => totals[0]?.key || riskCategories[0].key)
  const [hover, setHover] = useState(null)

  useEffect(() => {
    setSelectedKey(totals[0]?.key || riskCategories[0].key)
  }, [totals])

  const selectedSeries = riskCategories.filter((category) => category.key === selectedKey)
  const activeSeries = selectedSeries[0] || riskCategories[0]
  const width = 640
  const height = 260
  const left = 54
  const right = 18
  const top = 22
  const bottom = 42
  const chartWidth = width - left - right
  const chartHeight = height - top - bottom
  const maxValue = Math.max(...data.map((item) => item[activeSeries.key]), 8)
  const yMax = Math.ceil(maxValue / 2) * 2
  const ticks = [0, Math.round(yMax * 0.25), Math.round(yMax * 0.5), Math.round(yMax * 0.75), yMax]
  const x = (index) => left + (index / (data.length - 1 || 1)) * chartWidth
  const y = (value) => top + (1 - value / yMax) * chartHeight
  const pointsFor = (key) => data.map((item, index) => `${x(index)},${y(item[key])}`).join(' ')
  const hoverItem = hover === null ? null : data[hover.index]
  const hoverSeries = hover ? activeSeries : null

  return (
    <div className="relative px-5 pb-4 pt-4">
      <div className="mb-3 flex items-center justify-between gap-4">
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-[12px] font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <i className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: activeSeries.color }} />
            {activeSeries.label}
          </span>
        </div>
        <RiskCategoryDropdown selectedKey={selectedKey} onChange={setSelectedKey} />
      </div>
      <svg className="h-[260px] w-full overflow-visible" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <text x="0" y="12" className="fill-slate-300 text-[10px] font-semibold">事件数</text>
        {ticks.map((tick) => (
          <g key={tick}>
            <text x="28" y={y(tick) + 4} textAnchor="end" className="fill-slate-300 text-[11px]">{tick}</text>
            <line x1={left} x2={width - right} y1={y(tick)} y2={y(tick)} stroke="#F8FAFC" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </g>
        ))}
        <line x1={left} x2={left} y1={top} y2={height - bottom} stroke="#E2E8F0" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1={left} x2={width - right} y1={height - bottom} y2={height - bottom} stroke="#E2E8F0" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <polyline points={pointsFor(activeSeries.key)} fill="none" stroke={activeSeries.color} strokeWidth="3.6" vectorEffect="non-scaling-stroke" />
        {data.map((item, index) => (
          <g key={item.date}>
            <rect x={x(index) - chartWidth / data.length / 2} y={top} width={chartWidth / data.length} height={chartHeight} fill="transparent" onMouseEnter={() => setHover({ index, key: activeSeries.key })} onMouseLeave={() => setHover(null)} />
            <circle cx={x(index)} cy={y(item[activeSeries.key])} r={hover?.index === index ? 6 : 4.5} fill={activeSeries.color} stroke="white" strokeWidth="1.8" vectorEffect="non-scaling-stroke" onMouseEnter={() => setHover({ index, key: activeSeries.key })} />
            <text x={x(index)} y={height - 10} textAnchor="middle" className="fill-slate-500 text-[11px]">{item.label}</text>
          </g>
        ))}
      </svg>
      {hoverItem && hoverSeries && (
        <div className="pointer-events-none absolute rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] font-semibold text-slate-700 shadow-lg" style={{ left: `calc(${(hover.index / (data.length - 1 || 1)) * 100}% - 20px)`, top: 52 }}>
          <div className="font-bold text-slate-900">{hoverItem.date}</div>
          <div className="mt-1" style={{ color: hoverSeries.color }}>{hoverSeries.label}：{hoverItem[hoverSeries.key]}</div>
        </div>
      )}
    </div>
  )
}

function CategoryBadge({ category }) {
  const config = riskCategories.find((item) => item.label === category)
  return (
    <span className="inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset" style={{ backgroundColor: `${config?.color || '#94A3B8'}22`, color: config?.color || '#475569', borderColor: `${config?.color || '#94A3B8'}55` }}>
      {category}
    </span>
  )
}

export default function DriverDetailPage({ driver, onBack }) {
  const [startDate, setStartDate] = useState('2026-05-09')
  const [endDate, setEndDate] = useState('2026-05-15')
  const [selectedDetailEvent, setSelectedDetailEvent] = useState(null)
  const activeDriver = { ...fallbackDriver, ...driver }

  const filteredEvents = useMemo(() => {
    return eventRecords.filter((event) => event.date >= startDate && event.date <= endDate)
  }, [startDate, endDate])

  const trendData = useMemo(() => {
    return dailyRiskTrend.filter((item) => item.date >= startDate && item.date <= endDate)
  }, [startDate, endDate])

  const totalEvents = filteredEvents.length
  const highRiskEvents = filteredEvents.filter((event) => event.severity === 'High').length
  const categoryTotals = riskCategories.map((category) => ({
    ...category,
    count: filteredEvents.filter((event) => event.categoryKey === category.key).length,
  }))
  const mainCategory = categoryTotals.sort((a, b) => b.count - a.count)[0]?.label || '暂无'
  const status = getStatusByEvents(totalEvents, highRiskEvents)
  const mileageBase = Number.parseFloat(activeDriver.mileage || '386.2')
  const mileage = `${Math.max(12, mileageBase * (getDayCount(startDate, endDate) / 7)).toFixed(1)} mi`

  if (selectedDetailEvent) {
    return <EventDetailPage event={selectedDetailEvent} onBack={() => setSelectedDetailEvent(null)} />
  }

  return (
    <div className="relative z-20 -mx-6 -mt-[88px] min-h-screen bg-slate-50 xl:-mx-8">
      <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 xl:px-8">
        <div className="flex min-w-0 items-center gap-3 whitespace-nowrap">
          <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-2xl font-semibold text-slate-700 hover:bg-slate-100" type="button" onClick={onBack} aria-label="返回司机表现">
            ←
          </button>
          <span className="text-xl font-bold text-slate-950">司机详情</span>
        </div>
        <DateRangePicker align="right" startDate={startDate} endDate={endDate} onApplyRange={(nextStart, nextEnd) => { setStartDate(nextStart); setEndDate(nextEnd) }} />
      </header>

      <div className="space-y-6 px-6 py-6 xl:px-8">
      <div className="grid grid-cols-2 items-stretch gap-6">
        <Card title="司机概览">
          <div className="p-5">
            <div className="flex items-start justify-between gap-4 pb-5">
              <div className="min-w-0">
                <div className="truncate text-[28px] font-bold leading-tight text-slate-950">{activeDriver.driver}</div>
                <div className="mt-1 text-[15px] font-semibold text-slate-500">{activeDriver.vehicle}</div>
              </div>
              <span className={`inline-flex min-h-9 shrink-0 items-center rounded-full px-4 py-2 text-[15px] font-bold ring-1 ring-inset ${getStatusClass(status)}`}>
                {status}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-6 border-y border-slate-100 py-5">
              <DriverMetric label="总事件数" value={totalEvents} trend={1} tone="blue" />
              <DriverMetric label="高风险事件" value={highRiskEvents} trend={2} tone="red" />
              <DriverMetric label="总里程" value={mileage} trend={-1} muted />
            </div>

            <div className="mt-5 rounded-xl border border-red-100 bg-red-50/50 px-4 py-4">
              <div className="flex gap-3 text-[13px] leading-5 text-slate-700">
                <span className="mt-0.5 text-[16px] text-red-500">⚠️</span>
                <div className="font-semibold">{getRiskSummary(status, mainCategory)}</div>
              </div>
            </div>
          </div>
        </Card>

        <Card title="风险行为趋势">
          <MultiLineRiskChart data={trendData.length ? trendData : dailyRiskTrend.slice(-1)} />
        </Card>
      </div>

      <Card title="风险事件明细列表">
        <Table
          columns={[
            { label: '发生时间', width: 190 },
            { label: '事件类型', width: 220 },
            { label: '车辆', width: 160 },
            { label: '风险等级', width: 120 },
            { label: '审核状态', width: 130 },
          ]}
          rows={filteredEvents}
          minWidth="840px"
          renderRow={(row) => {
            const openEvent = () => setSelectedDetailEvent(buildDetailEvent(row, activeDriver))
            return (
            <tr
              key={row.id}
              className="cursor-pointer hover:bg-slate-50 focus:bg-slate-50 focus:outline-none"
              role="button"
              tabIndex={0}
              onClick={openEvent}
              onKeyDown={(event) => {
                if (event.key === 'Enter') openEvent()
              }}
            >
              <Td>{row.time}</Td>
              <Td className="font-semibold text-slate-950">{row.eventType}</Td>
              <Td className="font-semibold text-slate-900">{activeDriver.vehicle}</Td>
              <Td>
                <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${getSeverityClass(row.severity)}`}>
                  {getSeverityLabel(row.severity)}
                </span>
              </Td>
              <Td>{row.status}</Td>
            </tr>
            )
          }}
        />
      </Card>
      </div>
    </div>
  )
}
