const names = [
  '张明',
  '李强',
  '王磊',
  '陈晨',
  '赵宇',
  '孙菲',
  '林浩',
  '周倩',
  '马杰',
  '徐莉',
  '杨帆',
  '高宁',
]

const phaseOneEventTypes = [
  ['Mobile Usage', '使用手机', '分心驾驶'],
  ['Inattentive Driving', '注意力不集中驾驶', '分心驾驶'],
  ['Possible Drowsiness', '疑似疲劳驾驶', '分心驾驶'],
  ['No Seat Belt', '未系安全带', '安全规范违规'],
  ['Camera Blocked', '摄像头遮挡', '安全规范违规'],
  ['Harsh Brake', '急刹车', '激烈驾驶'],
  ['Harsh Accel', '急加速', '激烈驾驶'],
  ['Harsh Turn', '急转弯', '激烈驾驶'],
  ['Severe Speeding', '严重超速', '超速'],
  ['Collision', '碰撞事故', '碰撞事故'],
  ['Red Light Violation', '闯红灯', '交通标志与信号'],
  ['Incomplete Stop', '未完全停车', '交通标志与信号'],
]

const severities = ['High', 'Medium', 'Low']
const statuses = ['Pending', 'Confirmed', 'Ignored']
const sources = ['AI 摄像头', 'ELD / GPS']
const locations = [
  'I-65 北向，Indianapolis',
  'US-31，Carmel',
  'I-465 西向，Indianapolis',
  'E 96th St，Fishers',
  'I-70 东向，Greenfield',
  'Keystone Ave，Indianapolis',
  'US-40，Plainfield',
  'I-69 北向，Anderson',
]

export const safetyEvents = Array.from({ length: 30 }, (_, index) => {
  const type = phaseOneEventTypes[index % phaseOneEventTypes.length]
  const severity =
    type[2] === '碰撞事故' || type[1] === '严重超速'
      ? 'High'
      : severities[(index + (index % 3)) % severities.length]
  const status = statuses[index % statuses.length]

  return {
    id: `SE-20260515-${String(index + 1).padStart(3, '0')}`,
    eventType: type[0],
    chineseName: type[1],
    category: type[2],
    driverId: `D-${String(1050 + index).padStart(4, '0')}`,
    driver: names[index % names.length],
    vehicle: `T-${1000 + ((index * 137) % 8500)}`,
    fleet: ['长途干线', '本地配送', '专属车队', '多式联运'][index % 4],
    source: sources[index % sources.length],
    severity,
    status,
    eventTime: `2026-05-15 ${String(7 + Math.floor(index / 2)).padStart(2, '0')}:${String((index * 11) % 60).padStart(2, '0')}`,
    location: locations[index % locations.length],
    speed: `${38 + ((index * 7) % 46)} mph`,
  }
})

const behaviorCategories = [
  { label: '分心驾驶', color: 'bg-sky-500', stroke: '#2563eb' },
  { label: '安全规范违规', color: 'bg-emerald-500', stroke: '#22c55e' },
  { label: '激烈驾驶', color: 'bg-orange-500', stroke: '#f97316' },
  { label: '超速', color: 'bg-red-500', stroke: '#ef4444' },
  { label: '碰撞事故', color: 'bg-rose-600', stroke: '#be123c' },
  { label: '交通标志与信号', color: 'bg-violet-500', stroke: '#8b5cf6' },
]

export const behaviorDistribution = behaviorCategories.map((item) => ({
  ...item,
  value: safetyEvents.filter((event) => event.category === item.label).length,
}))

export const trendData = [
  { label: '05/09', value: 12 },
  { label: '05/10', value: 17 },
  { label: '05/11', value: 14 },
  { label: '05/12', value: 22 },
  { label: '05/13', value: 18 },
  { label: '05/14', value: 26 },
  { label: '05/15', value: 21 },
]

export const riskTrendData = [
  { date: '05/09', high: 2, medium: 5, low: 8 },
  { date: '05/10', high: 3, medium: 6, low: 7 },
  { date: '05/11', high: 2, medium: 5, low: 9 },
  { date: '05/12', high: 5, medium: 7, low: 8 },
  { date: '05/13', high: 4, medium: 6, low: 9 },
  { date: '05/14', high: 6, medium: 8, low: 6 },
  { date: '05/15', high: 3, medium: 7, low: 10 },
]

export const driverPerformance = Array.from({ length: 20 }, (_, index) => ({
  rank: index + 1,
  driver: names[index % names.length],
  fleet: ['长途干线', '本地配送', '专属车队', '多式联运'][index % 4],
  tags: ['全部司机', '高里程', '新司机', '需要辅导'][index % 4],
  safetyScore: 98 - ((index * 4) % 39),
  distanceDriven: `${(1250 + index * 318).toLocaleString()} mi`,
  totalBehaviors: 4 + ((index * 3) % 24),
  overSpeedLimit: `${1 + ((index * 2) % 15)}%`,
}))

export const driverRiskGroups = [
  {
    group: '激烈驾驶',
    rows: [
      ['急刹车', 6, '4.1%', '-7'],
      ['急加速', 3, '2.1%', '-4'],
      ['急转弯', 5, '3.4%', '-5'],
    ],
  },
  {
    group: '超速',
    rows: [
      ['严重超速', 4, '2.8%', '-12'],
    ],
  },
  {
    group: '安全规范违规',
    rows: [
      ['未系安全带', 7, '4.8%', '-9'],
      ['摄像头遮挡', 2, '1.4%', '-3'],
    ],
  },
  {
    group: '分心驾驶',
    rows: [
      ['使用手机', 5, '3.2%', '-10'],
      ['注意力不集中驾驶', 3, '2.0%', '-7'],
      ['疑似疲劳驾驶', 2, '1.5%', '-8'],
    ],
  },
  {
    group: '交通标志与信号',
    rows: [
      ['闯红灯', 2, '1.2%', '-8'],
      ['未完全停车', 3, '1.8%', '-5'],
    ],
  },
]
