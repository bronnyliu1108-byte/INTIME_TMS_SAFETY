import { BarChart, LineChart } from '../components/charts.jsx'
import { Badge, Card } from '../components/ui.jsx'
import { behaviorDistribution, safetyEvents, trendData } from '../data/mockData.js'

export default function OverviewPage() {
  const stats = [
    ['总事件数', safetyEvents.length, '正常'],
    ['分心驾驶', safetyEvents.filter((event) => event.category === '分心驾驶').length, '警告'],
    ['急刹/急加速', safetyEvents.filter((event) => event.category === '急刹/急加速').length, '警告'],
    ['高风险', safetyEvents.filter((event) => event.severity === 'High').length, '高风险'],
    ['待处理', safetyEvents.filter((event) => event.status === 'Pending').length, '待处理'],
    ['已确认', safetyEvents.filter((event) => event.status === 'Confirmed').length, '已确认'],
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-5 xl:grid-cols-6">
        {stats.map(([label, value, tone]) => (
          <Card key={label} className="p-5">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="text-[15px] font-semibold text-slate-600">{label}</div>
              <Badge tone={tone}>{tone}</Badge>
            </div>
            <div className="text-4xl font-semibold text-slate-950">{value}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card title="行为分布柱状图">
          <BarChart data={behaviorDistribution} height={300} />
        </Card>
        <Card title="事件趋势折线图">
          <LineChart data={trendData} height={300} />
        </Card>
      </div>
    </div>
  )
}
