import { useState } from 'react'
import { safetyEvents } from '../data/mockData.js'

const behaviorOptions = ['使用手机', '疲劳驾驶', '未系安全带', '抽烟', '打电话']
const driverOptions = ['陈晨', '张明', '王磊', '李强']
const statusLabel = { Pending: '待处理', Confirmed: '成立', Ignored: '不成立' }

const tripEvents = [
  { key: 'start', marker: 'A', label: 'E 96th St, Fishers', time: '5/23/2026 18:00 PM PST', type: 'point' },
  { key: 'current', time: '5/23/2026 18:00 PM PST', current: true },
  { key: 'end', marker: 'B', label: 'Keystone Ave, Indianapolis', time: '5/23/2026 18:00 PM PST', type: 'point' },
]

const speedPoints = [
  { time: '4:24:50 PM', speed: 48 },
  { time: '4:24:51 PM', speed: 51 },
  { time: '4:24:52 PM', speed: 55 },
  { time: '4:24:53 PM', speed: 52, trigger: true },
  { time: '4:24:54 PM', speed: 49 },
  { time: '4:24:55 PM', speed: 46 },
]

const initialComments = [
  { time: '2026-05-15 21:10', author: '陈经理', content: '司机存在明显疲劳驾驶行为' },
  { time: '2026-05-15 21:15', author: '王强', content: '已联系司机确认情况' },
]

function formatNow() {
  const date = new Date()
  const yyyy = date.getFullYear()
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  const hh = String(date.getHours()).padStart(2, '0')
  const mi = String(date.getMinutes()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}`
}

function getInitialIndex(event) {
  const index = safetyEvents.findIndex((item) => item.id === event?.id)
  return index >= 0 ? index : 0
}

function buildInitialLogs(systemLabel, status) {
  return [
    { time: '2026-05-15 21:10', content: `系统自动识别：${systemLabel}` },
    { time: '2026-05-15 20:58', content: `系统将状态改为【${statusLabel[status] || '待处理'}】` },
  ]
}

export default function EventDetailPage({ event, onBack }) {
  const [currentIndex, setCurrentIndex] = useState(() => getInitialIndex(event))
  const active = safetyEvents[currentIndex] || safetyEvents[0]
  const systemLabel = active.chineseName || '未系安全带'
  const [reviewStatus, setReviewStatus] = useState(active.status || 'Pending')
  const [manualLabels, setManualLabels] = useState([])
  const [isLabelModalOpen, setIsLabelModalOpen] = useState(false)
  const [comments, setComments] = useState(initialComments)
  const [auditLogs, setAuditLogs] = useState(() => buildInitialLogs(systemLabel, active.status || 'Pending'))
  const [selectedDriver, setSelectedDriver] = useState(active.driver)
  const [isDriverEditorOpen, setIsDriverEditorOpen] = useState(false)
  const manualDisplayLabels = manualLabels.filter((label) => label !== systemLabel)
  const displayedBehaviors = [systemLabel, ...manualDisplayLabels]

  const loadEventAt = (nextIndex) => {
    const nextEvent = safetyEvents[nextIndex]
    if (!nextEvent) return
    const nextSystemLabel = nextEvent.chineseName || '未系安全带'
    const nextStatus = nextEvent.status || 'Pending'
    setCurrentIndex(nextIndex)
    setReviewStatus(nextStatus)
    setManualLabels([])
    setComments(initialComments)
    setAuditLogs(buildInitialLogs(nextSystemLabel, nextStatus))
    setSelectedDriver(nextEvent.driver)
    setIsLabelModalOpen(false)
    setIsDriverEditorOpen(false)
  }

  const handleReview = (status) => {
    setReviewStatus(status)
    setAuditLogs((currentLogs) => [
      { time: formatNow(), content: `当前用户 将事件状态改为【${statusLabel[status]}】` },
      ...currentLogs,
    ])
  }

  const handleNavigate = (direction) => {
    const nextIndex = direction === 'prev' ? currentIndex - 1 : currentIndex + 1
    if (nextIndex < 0 || nextIndex >= safetyEvents.length) return
    loadEventAt(nextIndex)
  }

  const handleAddComment = (content) => {
    const trimmed = content.trim()
    if (!trimmed) return false
    const time = formatNow()
    setComments((currentComments) => [{ time, author: '当前用户', content: trimmed }, ...currentComments])
    setAuditLogs((currentLogs) => [
      { time, content: '当前用户 添加评论' },
      ...currentLogs,
    ])
    return true
  }

  const handleSaveLabels = (nextLabels) => {
    const normalizedNextLabels = nextLabels.filter((label) => label !== systemLabel)
    const previousBehaviors = [systemLabel, ...manualLabels].join(' / ')
    const nextBehaviors = [systemLabel, ...normalizedNextLabels].join(' / ')
    const addedLabels = normalizedNextLabels.filter((label) => !manualLabels.includes(label))
    setManualLabels(normalizedNextLabels)
    if (previousBehaviors !== nextBehaviors) {
      setAuditLogs((currentLogs) => [
        {
          time: formatNow(),
          content: addedLabels.length
            ? `当前用户 编辑事件标签：新增行为：${addedLabels.join(' / ')}`
            : `当前用户 修改事件行为：${previousBehaviors} → ${nextBehaviors}`,
        },
        ...currentLogs,
      ])
    }
    setIsLabelModalOpen(false)
  }

  const handleSaveDriver = (driver) => {
    const previousDriver = selectedDriver
    setSelectedDriver(driver)
    if (previousDriver !== driver) {
      setAuditLogs((currentLogs) => [
        { time: formatNow(), content: `当前用户 修改司机：${previousDriver} → ${driver}` },
        ...currentLogs,
      ])
    }
    setIsDriverEditorOpen(false)
  }

  return (
    <div className="relative z-20 -mx-6 -mt-[88px] min-h-screen bg-slate-50 xl:-mx-8">
      <TopToolbar
        active={active}
        currentIndex={currentIndex}
        displayedBehaviors={displayedBehaviors}
        manualLabels={manualDisplayLabels}
        onBack={onBack}
        onNavigate={handleNavigate}
        onReview={handleReview}
        onEditLabels={() => setIsLabelModalOpen(true)}
        reviewStatus={reviewStatus}
        totalCount={safetyEvents.length}
      />

      <div className="px-6 py-5">
        <div className="grid grid-cols-[minmax(0,72fr)_minmax(340px,28fr)] gap-6">
          <main className="space-y-4">
            <DualVideoReview />
            <ECUSpeedPanel />
            <ReviewNotes logs={auditLogs} comments={comments} onAddComment={handleAddComment} />
          </main>

          <aside className="space-y-4">
            <TripTimeline displayedBehaviors={displayedBehaviors} manualLabels={manualDisplayLabels} reviewStatus={reviewStatus} />
            <DriverVehicleCard event={active} driverName={selectedDriver} isEditorOpen={isDriverEditorOpen} onEdit={() => setIsDriverEditorOpen(true)} onCancelEdit={() => setIsDriverEditorOpen(false)} onSaveDriver={handleSaveDriver} />
            <MiniMap location={active.location} />
          </aside>
        </div>
      </div>

      {isLabelModalOpen && (
        <EditLabelsModal
          systemLabel={systemLabel}
          manualLabels={manualDisplayLabels}
          onCancel={() => setIsLabelModalOpen(false)}
          onSave={handleSaveLabels}
        />
      )}
    </div>
  )
}

function TopToolbar({ active, currentIndex, displayedBehaviors, manualLabels, onBack, onNavigate, onReview, onEditLabels, reviewStatus, totalCount }) {
  const isFirst = currentIndex === 0
  const isLast = currentIndex === totalCount - 1

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-2xl font-semibold text-slate-700 hover:bg-slate-100" type="button" onClick={onBack} aria-label="返回安全收件箱">
          ←
        </button>
        <div className="flex min-w-0 items-center gap-4 whitespace-nowrap">
          <span className="text-xl font-bold text-slate-950">事件详情</span>
          <span className="flex min-w-0 items-center gap-1.5 truncate text-[19px] font-semibold text-slate-700">
            <span className="font-bold text-slate-900">
              {displayedBehaviors.map((behavior, index) => (
                <span key={`${behavior}-${index}`}>
                  {index > 0 && <span className="mx-1.5 text-slate-300">/</span>}
                  {behavior}
                  {manualLabels.includes(behavior) && <span className="ml-1 text-[14px] text-blue-600" title="人工添加行为">✎</span>}
                </span>
              ))}
            </span>
            <button className="flex h-8 w-8 items-center justify-center rounded-md text-[20px] text-blue-600 hover:bg-blue-50 hover:text-blue-700" type="button" onClick={onEditLabels} aria-label="编辑事件标签">
              ✎
            </button>
            <span className="text-slate-300">·</span>
            <span className="text-[16px] font-semibold text-slate-500">{active.eventTime}</span>
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-4">
        <StatusDropdown status={reviewStatus} onReview={onReview} />
        <div className="text-[16px] font-bold text-slate-600">{currentIndex + 1} / {totalCount}</div>
        <div className="flex items-center gap-1.5">
          <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-2xl text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40" type="button" onClick={() => onNavigate('prev')} aria-label="上一条" disabled={isFirst}>
            ‹
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-2xl text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40" type="button" onClick={() => onNavigate('next')} aria-label="下一条" disabled={isLast}>
            ›
          </button>
        </div>
      </div>
    </header>
  )
}

function EditLabelsModal({ systemLabel, manualLabels, onCancel, onSave }) {
  const [draftLabels, setDraftLabels] = useState(manualLabels)

  const handleToggle = (label) => {
    if (label === systemLabel) return
    if (draftLabels.includes(label)) {
      setDraftLabels(draftLabels.filter((item) => item !== label))
      return
    }
    setDraftLabels([...draftLabels, label])
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 px-4">
      <section className="w-full max-w-md rounded-xl bg-white shadow-2xl">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-xl font-bold text-slate-950">编辑事件标签</h2>
        </div>
        <div className="px-5 py-4">
          <div className="mb-3 text-[13px] font-semibold text-slate-500">请选择一个或多个行为</div>
          <div className="overflow-hidden rounded-lg border border-slate-200">
            {behaviorOptions.map((label) => {
              const isSystem = label === systemLabel
              const checked = isSystem || draftLabels.includes(label)
              return (
                <button key={label} className={`flex w-full items-center gap-3 border-b border-slate-100 px-4 py-3 text-left text-[15px] font-semibold last:border-b-0 ${isSystem ? 'cursor-default bg-slate-50 text-slate-500' : 'text-slate-800 hover:bg-blue-50'}`} type="button" onClick={() => handleToggle(label)}>
                  <span className={`flex h-5 w-5 items-center justify-center rounded border text-xs ${checked ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-transparent'}`}>
                    ✓
                  </span>
                  {label}
                  {isSystem && <span className="ml-auto text-xs text-slate-400">系统识别</span>}
                </button>
              )
            })}
          </div>
          <div className="mt-4 space-y-2 text-[13px] font-semibold">
            <div className="text-slate-500">
              系统识别：<span className="text-slate-800">{systemLabel}</span>
            </div>
            <div className="text-slate-500">
              人工标记：<span className="text-slate-800">{draftLabels.length ? draftLabels.join(' / ') : '未选择'}</span>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-slate-100 px-5 py-4">
          <button className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-[14px] font-bold text-slate-700 hover:bg-slate-50" type="button" onClick={onCancel}>
            取消
          </button>
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-[14px] font-bold text-white hover:bg-blue-700" type="button" onClick={() => onSave(draftLabels)}>
            保存
          </button>
        </div>
      </section>
    </div>
  )
}

function StatusDropdown({ status, onReview }) {
  const [open, setOpen] = useState(false)
  const options = [
    { key: 'Pending', label: '待处理', className: 'text-orange-700 hover:bg-orange-50' },
    { key: 'Confirmed', label: '成立', className: 'text-emerald-700 hover:bg-emerald-50' },
    { key: 'Ignored', label: '不成立', className: 'text-slate-600 hover:bg-slate-100' },
  ]
  const active = options.find((item) => item.key === status) || options[0]
  const activeClass = {
    Pending: 'border-orange-200 bg-orange-50 text-orange-700',
    Confirmed: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    Ignored: 'border-slate-200 bg-slate-100 text-slate-600',
  }[active.key]

  const handleSelect = (key) => {
    onReview(key)
    setOpen(false)
  }

  return (
    <div className="relative">
      <button className={`h-10 rounded-lg border px-4 text-[15px] font-bold ${activeClass}`} type="button" onClick={() => setOpen((current) => !current)}>
        {active.label} ▼
      </button>
      {open && (
        <div className="absolute right-0 top-12 z-20 w-32 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
          {options.map((option) => (
            <button key={option.key} className={`block w-full px-3 py-2.5 text-left text-[14px] font-semibold ${option.className}`} type="button" onClick={() => handleSelect(option.key)}>
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function DualVideoReview() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-sm">
      <div className="grid h-[540px] grid-cols-2 gap-px bg-slate-800 p-px">
        <CameraPane variant="road" />
        <CameraPane variant="driver" />
      </div>
      <div className="flex h-12 items-center justify-between border-t border-slate-800 bg-slate-950 px-5 text-[13px] font-semibold text-slate-400">
        <span>AI Camera Review</span>
        <span>00:00 / 00:14</span>
      </div>
    </section>
  )
}

function CameraPane({ variant }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const isRoad = variant === 'road'

  return (
    <div className="relative flex min-w-0 items-center justify-center overflow-hidden bg-slate-900">
      <div className={`absolute inset-0 ${isRoad ? 'bg-[radial-gradient(circle_at_center,rgba(51,65,85,0.9),rgba(15,23,42,1))]' : 'bg-[radial-gradient(circle_at_top,rgba(71,85,105,0.8),rgba(15,23,42,1))]'}`} />
      {isRoad ? <RoadScene /> : <DriverScene />}
      <button className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-2xl text-slate-950 shadow-xl" type="button" onClick={() => setIsPlaying((current) => !current)}>
        {isPlaying ? 'Ⅱ' : '▶'}
      </button>
    </div>
  )
}

function RoadScene() {
  return (
    <>
      <div className="absolute inset-x-0 bottom-0 h-[58%] bg-slate-700" />
      <div className="absolute bottom-0 left-1/2 h-[58%] w-1 -translate-x-1/2 bg-white/70" />
      <div className="absolute bottom-0 left-[28%] h-[52%] w-[2px] rotate-12 bg-white/30" />
      <div className="absolute bottom-0 right-[28%] h-[52%] w-[2px] -rotate-12 bg-white/30" />
    </>
  )
}

function DriverScene() {
  return (
    <>
      <div className="absolute bottom-0 h-[34%] w-[58%] rounded-t-[90px] bg-slate-800" />
      <div className="absolute bottom-[30%] h-20 w-20 rounded-full bg-slate-600" />
      <div className="absolute bottom-[18%] h-16 w-32 rounded-t-full bg-slate-700" />
    </>
  )
}

function ECUSpeedPanel() {
  return (
    <section className="h-[245px] overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-sm">
      <div className="flex h-11 items-center justify-between border-b border-slate-800 px-5">
        <h2 className="text-[16px] font-bold text-white">ECU Speed</h2>
        <div className="flex items-center gap-2 text-[12px] font-semibold text-slate-400">
          <span className="h-2 w-2 rounded-full bg-blue-400" />
          车速
          <span className="ml-4 h-2 w-2 rounded-full bg-red-500" />
          事件点
        </div>
      </div>
      <SpeedChart />
    </section>
  )
}

function SpeedChart() {
  const width = 760
  const height = 190
  const left = 48
  const right = 18
  const top = 14
  const bottom = 42
  const chartWidth = width - left - right
  const chartHeight = height - top - bottom
  const minSpeed = 40
  const maxSpeed = 60
  const x = (index) => left + (index / (speedPoints.length - 1)) * chartWidth
  const y = (speed) => top + (1 - (speed - minSpeed) / (maxSpeed - minSpeed)) * chartHeight
  const linePoints = speedPoints.map((point, index) => `${x(index)},${y(point.speed)}`).join(' ')
  const triggerIndex = speedPoints.findIndex((point) => point.trigger)
  const trigger = speedPoints[triggerIndex]

  return (
    <div className="px-5 py-2">
      <svg className="h-[190px] w-full overflow-visible" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        {[40, 45, 50, 55, 60].map((tick) => (
          <g key={tick}>
            <text x="0" y={y(tick) + 4} className="fill-slate-500 text-[11px]">
              {tick}
            </text>
            <line x1={left} x2={width - right} y1={y(tick)} y2={y(tick)} stroke="#1e293b" strokeWidth="1" />
          </g>
        ))}
        <line x1={left} x2={left} y1={top} y2={height - bottom} stroke="#334155" strokeWidth="1" />
        <line x1={left} x2={width - right} y1={height - bottom} y2={height - bottom} stroke="#334155" strokeWidth="1" />
        <polyline points={linePoints} fill="none" stroke="#38bdf8" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        {trigger && (
          <g>
            <line x1={x(triggerIndex)} x2={x(triggerIndex)} y1={top} y2={height - bottom} stroke="#ef4444" strokeDasharray="5 5" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <circle cx={x(triggerIndex)} cy={y(trigger.speed)} r="5" fill="#ef4444" stroke="#fee2e2" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </g>
        )}
        {speedPoints.map((point, index) => (
          <text key={point.time} x={x(index)} y={height - 12} textAnchor="middle" className="fill-slate-500 text-[10px]">
            {point.time}
          </text>
        ))}
      </svg>
    </div>
  )
}

function ReviewNotes({ logs, comments, onAddComment }) {
  const [activeTab, setActiveTab] = useState('logs')
  const [commentText, setCommentText] = useState('')

  const handleSubmit = () => {
    const submitted = onAddComment(commentText)
    if (submitted) setCommentText('')
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex h-12 items-center border-b border-slate-100 px-5">
        <button className={`mr-5 h-12 border-b-2 text-[15px] font-bold ${activeTab === 'logs' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500 hover:text-slate-800'}`} type="button" onClick={() => setActiveTab('logs')}>
          审核日志
        </button>
        <button className={`h-12 border-b-2 text-[15px] font-bold ${activeTab === 'comments' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500 hover:text-slate-800'}`} type="button" onClick={() => setActiveTab('comments')}>
          评论
        </button>
      </div>

      <div className="divide-y divide-slate-100 px-5">
        {activeTab === 'logs'
          ? logs.map((log) => (
              <div key={`${log.time}-${log.content}`} className="py-3">
                <div className="text-[13px] font-semibold text-slate-500">{log.time}</div>
                <div className="mt-1 text-[14px] font-semibold text-slate-800">{log.content}</div>
              </div>
            ))
          : comments.map((comment) => (
              <div key={`${comment.time}-${comment.author}-${comment.content}`} className="py-3">
                <div className="text-[13px] font-semibold text-slate-500">{comment.time}</div>
                <div className="mt-1 text-[14px] font-semibold text-slate-800">{comment.author}：</div>
                <div className="mt-1 text-[14px] text-slate-600">{comment.content}</div>
              </div>
            ))}
      </div>

      {activeTab === 'comments' && (
        <div className="border-t border-slate-100 p-5">
          <textarea
            className="min-h-[82px] w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-[14px] text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="输入评论内容"
            value={commentText}
            onChange={(event) => setCommentText(event.target.value)}
          />
          <div className="mt-3 flex justify-end">
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-[14px] font-bold text-white hover:bg-blue-700" type="button" onClick={handleSubmit}>
              提交
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

function TripTimeline({ displayedBehaviors, manualLabels, reviewStatus }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4">
        <h2 className="text-[17px] font-bold text-slate-950">本次行程事件</h2>
      </div>
      <div className="p-5">
        <div className="space-y-3">
          {tripEvents.map((item, index) => {
            const isPoint = item.type === 'point'
            return (
              <div key={item.key} className="grid grid-cols-[22px_minmax(0,1fr)] gap-3">
                <div className="relative flex justify-center">
                  <span className={`relative z-10 mt-2 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ring-4 ${item.current ? 'bg-red-500 text-white ring-red-100' : 'bg-slate-900 text-white ring-slate-100'}`}>
                    {isPoint ? item.marker : ''}
                  </span>
                  {index < tripEvents.length - 1 && <span className="absolute top-7 h-14 w-px bg-slate-200" />}
                </div>
                <div className={`rounded-lg px-3 py-2 ${item.current ? 'bg-blue-50 ring-1 ring-blue-100' : ''}`}>
                  {item.current ? (
                    <div className="flex flex-wrap gap-2">
                      {displayedBehaviors.map((behavior) => {
                        const manual = manualLabels.includes(behavior)
                        return (
                          <span key={behavior} className="inline-flex items-center rounded-full bg-white px-2.5 py-1 text-[12px] font-bold text-slate-800 ring-1 ring-inset ring-slate-200">
                            {behavior}
                            {manual && <span className="ml-1 text-blue-600" title="人工添加行为">✎</span>}
                          </span>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="text-[14px] font-bold text-slate-800">{item.label}</div>
                  )}
                  <div className="mt-1 text-[12px] font-semibold text-slate-500">{item.time}</div>
                  {item.current && (
                    <div className="mt-2 flex items-center gap-2 text-[12px] font-semibold">
                      <span className="text-orange-600">{statusLabel[reviewStatus]}</span>
                      <span className="rounded-full bg-orange-100 px-2 py-0.5 text-orange-700">当前</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function DriverVehicleCard({ event, driverName, isEditorOpen, onEdit, onCancelEdit, onSaveDriver }) {
  const [draftDriver, setDraftDriver] = useState(driverName)

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-700">
            {driverName?.slice(0, 1) || '司'}
          </div>
          <div className="min-w-0">
            <div className="truncate text-xl font-bold text-slate-950">{driverName}</div>
            <div className="mt-1 text-[14px] font-semibold text-slate-600">{event.vehicle}</div>
          </div>
        </div>
        <button className="shrink-0 rounded-lg bg-blue-600 px-3 py-2 text-[14px] font-semibold text-white hover:bg-blue-700" type="button" onClick={() => { setDraftDriver(driverName); onEdit() }}>
          编辑司机
        </button>
      </div>

      {isEditorOpen && (
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <select className="h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] font-semibold text-slate-700 outline-none focus:border-blue-500" value={draftDriver} onChange={(event) => setDraftDriver(event.target.value)}>
            {driverOptions.map((driver) => (
              <option key={driver} value={driver}>{driver}</option>
            ))}
          </select>
          <div className="mt-3 flex justify-end gap-2">
            <button className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[13px] font-bold text-slate-600 hover:bg-slate-50" type="button" onClick={onCancelEdit}>取消</button>
            <button className="rounded-md bg-blue-600 px-3 py-1.5 text-[13px] font-bold text-white hover:bg-blue-700" type="button" onClick={() => onSaveDriver(draftDriver)}>保存</button>
          </div>
        </div>
      )}

      <div className="mt-4">
        <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-[13px] font-bold text-blue-700 ring-1 ring-inset ring-blue-200">
          自定义标签
        </span>
      </div>
    </section>
  )
}

function MiniMap({ location }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-3">
        <h2 className="text-[17px] font-bold text-slate-950">位置</h2>
        <div className="mt-1 truncate text-[13px] font-semibold text-slate-500">{location}</div>
      </div>
      <div className="relative h-[220px] bg-slate-100">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(148,163,184,0.16)_1px,transparent_1px),linear-gradient(rgba(148,163,184,0.16)_1px,transparent_1px)] bg-[size:30px_30px]" />
        <div className="absolute left-7 top-12 h-20 w-32 rounded-full border-[8px] border-slate-300/70" />
        <div className="absolute bottom-10 right-8 h-24 w-36 rounded-full border-[8px] border-slate-300/70" />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 380 220" preserveAspectRatio="none">
          <path d="M34 176 C92 108, 132 132, 174 82 S284 58, 342 28" fill="none" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
          <circle cx="34" cy="176" r="13" fill="#111827" />
          <text x="34" y="181" textAnchor="middle" className="fill-white text-[12px] font-bold">A</text>
          <circle cx="342" cy="28" r="13" fill="#111827" />
          <text x="342" y="33" textAnchor="middle" className="fill-white text-[12px] font-bold">B</text>
          <circle cx="174" cy="82" r="9" fill="#ef4444" stroke="white" strokeWidth="4" />
        </svg>
      </div>
    </section>
  )
}
