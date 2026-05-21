import Badge from './Badge.jsx'

export default function EventDrawer({ event, onClose }) {
  if (!event) {
    return null
  }

  return (
    <div className="fixed inset-0 z-40">
      <button
        type="button"
        className="absolute inset-0 bg-slate-950/25"
        aria-label="Close drawer"
        onClick={onClose}
      />
      <aside className="absolute right-0 top-0 h-full w-[420px] overflow-y-auto border-l border-slate-200 bg-white shadow-2xl">
        <div className="flex h-11 items-center justify-between border-b border-slate-200 px-4">
          <div>
            <div className="text-[13px] font-bold text-slate-950">安全事件详情</div>
            <div className="text-[11px] text-slate-500">{event.id}</div>
          </div>
          <button className="rounded border border-slate-200 px-2 py-1 text-[12px]" type="button" onClick={onClose}>
            关闭
          </button>
        </div>

        <div className="space-y-4 p-4">
          <section>
            <div className="mb-2 text-[12px] font-bold text-slate-700">视频区域</div>
            <div className="flex aspect-video items-center justify-center rounded border border-slate-300 bg-slate-900 text-slate-300">
              <div className="text-center">
                <div className="mx-auto mb-2 h-8 w-12 rounded-sm border border-slate-500" />
                <div className="text-[12px]">Mock Event Video</div>
              </div>
            </div>
          </section>

          <InfoBlock title="事件信息">
            <InfoRow label="Event Type" value={event.eventType} />
            <InfoRow label="中文名称" value={event.chineseName} />
            <InfoRow label="Category" value={event.category} />
            <InfoRow label="Source" value={event.source} />
            <InfoRow label="Severity" value={<Badge value={event.severity} />} />
            <InfoRow label="Status" value={<Badge value={event.status} />} />
          </InfoBlock>

          <InfoBlock title="司机信息">
            <InfoRow label="Driver" value={event.driver} />
          </InfoBlock>

          <InfoBlock title="车辆信息">
            <InfoRow label="Vehicle" value={event.vehicle} />
            <InfoRow label="Speed" value={event.speed} />
            <InfoRow label="Duration" value={event.duration} />
          </InfoBlock>

          <InfoBlock title="时间地点">
            <InfoRow label="Event Time" value={event.eventTime} />
            <InfoRow label="Location" value={event.location} />
          </InfoBlock>

          <div className="sticky bottom-0 -mx-4 flex gap-2 border-t border-slate-200 bg-white p-4">
            <button
              type="button"
              className="h-8 flex-1 rounded bg-blue-600 text-[12px] font-semibold text-white hover:bg-blue-700"
              onClick={() => console.log('Confirm event', event.id)}
            >
              Confirm
            </button>
            <button
              type="button"
              className="h-8 flex-1 rounded border border-slate-300 bg-white text-[12px] font-semibold text-slate-700 hover:bg-slate-50"
              onClick={() => console.log('Ignore event', event.id)}
            >
              Ignore
            </button>
          </div>
        </div>
      </aside>
    </div>
  )
}

function InfoBlock({ title, children }) {
  return (
    <section className="rounded border border-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-slate-50 px-3 py-2 text-[12px] font-bold text-slate-700">
        {title}
      </div>
      <div className="divide-y divide-slate-100">{children}</div>
    </section>
  )
}

function InfoRow({ label, value }) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-3 px-3 py-2 text-[12px]">
      <div className="text-slate-500">{label}</div>
      <div className="font-medium text-slate-900">{value}</div>
    </div>
  )
}
