import { useEffect, useState } from 'react'
import { Card } from '../components/ui.jsx'

const initialDriverRules = [
  {
    key: 'attention',
    title: '需关注司机',
    tone: 'red',
    summary: '近期持续出现高风险行为，建议运营介入关注。',
    priority: '优先级最高',
    period: '近7天',
    downgrade: {
      label: '连续 7 天无高风险事件 → 自动降级为「观察中」',
      target: '观察中',
      days: 7,
      trigger: '无高风险事件',
    },
    conditions: [
      { key: 'highRiskEvents', label: '高风险事件数', enabled: true, threshold: 3 },
      { key: 'mediumRiskEvents', label: '中风险事件数', enabled: false, threshold: 6 },
      { key: 'totalEvents', label: '总事件数', enabled: false, threshold: 10 },
      { key: 'consecutiveRiskDays', label: '连续风险天数', enabled: true, threshold: 3 },
    ],
  },
  {
    key: 'watching',
    title: '观察中司机',
    tone: 'orange',
    summary: '近期开始出现风险趋势，建议持续观察。',
    priority: '风险趋势缓冲层',
    period: '近7天',
    downgrade: {
      label: '连续 7 天无任何风险事件 → 自动降级为「正常」',
      target: '正常',
      days: 7,
      trigger: '无任何风险事件',
    },
    conditions: [
      { key: 'highRiskEvents', label: '高风险事件数', enabled: true, threshold: 1 },
      { key: 'mediumRiskEvents', label: '中风险事件数', enabled: true, threshold: 2 },
      { key: 'totalEvents', label: '总事件数', enabled: true, threshold: 3 },
      { key: 'consecutiveRiskDays', label: '连续风险天数', enabled: true, threshold: 1 },
    ],
  },
  {
    key: 'normal',
    title: '正常司机',
    tone: 'green',
    summary: '未命中观察中或需关注规则时，系统自动归类为正常司机。',
    priority: '默认状态',
    period: '近7天',
    conditions: [],
  },
]

const initialEventRules = [
  { eventType: '使用手机', category: '分心驾驶', severity: '中风险', enabled: true },
  { eventType: '注意力不集中驾驶', category: '分心驾驶', severity: '中风险', enabled: true },
  { eventType: '疑似疲劳驾驶', category: '分心驾驶', severity: '高风险', enabled: true },
  { eventType: '未系安全带', category: '安全规范违规', severity: '高风险', enabled: true },
  { eventType: '急刹车', category: '激烈驾驶', severity: '中风险', enabled: true },
  { eventType: '急加速', category: '激烈驾驶', severity: '中风险', enabled: true },
  { eventType: '急转弯', category: '激烈驾驶', severity: '中风险', enabled: true },
  { eventType: '严重超速', category: '超速', severity: '高风险', enabled: true },
  { eventType: '碰撞事故', category: '碰撞事故', severity: '高风险', enabled: true },
  { eventType: '闯红灯', category: '交通标志与信号', severity: '高风险', enabled: true },
  { eventType: '未完全停车', category: '交通标志与信号', severity: '低风险', enabled: true },
  { eventType: '摄像头遮挡', category: '安全规范违规', severity: '低风险', enabled: true },
]

function toneClass(tone) {
  return {
    red: 'bg-red-50 text-red-700 ring-red-200',
    orange: 'bg-orange-50 text-orange-700 ring-orange-200',
    green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  }[tone]
}

function RuleCard({ rule, onEdit }) {
  const editable = rule.key !== 'normal'
  const title = editable ? rule.title : '正常司机（默认状态）'

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-[18px] font-bold text-slate-950">{title}</h3>
            {editable && (
              <span className={`rounded-full px-2.5 py-1 text-[12px] font-bold ring-1 ring-inset ${toneClass(rule.tone)}`}>
                {rule.priority}
              </span>
            )}
          </div>
          <p className="mt-2 text-[13px] leading-5 text-slate-500">{rule.summary}</p>
        </div>
        {editable && (
          <button
            className="h-8 shrink-0 rounded-lg border border-slate-300 bg-white px-3 text-[13px] font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-950"
            type="button"
            onClick={() => onEdit(rule)}
          >
            配置规则
          </button>
        )}
      </div>

      <div className="mt-5">
        {editable ? (
          <div className="space-y-2.5">
            {rule.conditions.map((condition) => (
              <div
                key={condition.key}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[14px] font-semibold ${
                  condition.enabled ? 'bg-slate-50 text-slate-800' : 'bg-slate-50/70 text-slate-400'
                }`}
              >
                <span className={`w-4 text-center text-[14px] ${condition.enabled ? 'text-blue-600' : 'text-slate-400'}`}>
                  {condition.enabled ? '✓' : '○'}
                </span>
                <span>
                  {condition.label} ≥ {condition.threshold}
                  {!condition.enabled && <span className="ml-1">（未启用）</span>}
                </span>
              </div>
            ))}
            <div className="rounded-lg bg-slate-50 px-3 py-2 text-[13px] font-semibold text-slate-500">
              降级规则：{rule.downgrade.label}
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-emerald-50 px-4 py-4 text-[14px] font-semibold leading-6 text-emerald-800 ring-1 ring-inset ring-emerald-100">
            未命中观察中或需关注规则时，系统自动归类为正常司机。正常司机不需要单独配置阈值。
          </div>
        )}
      </div>
    </section>
  )
}

function Switch({ checked, onChange }) {
  return (
    <button
      className={`relative h-6 w-11 rounded-full transition ${checked ? 'bg-blue-600' : 'bg-slate-300'}`}
      type="button"
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
    >
      <span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${checked ? 'left-6' : 'left-1'}`} />
    </button>
  )
}

function EditRuleModal({ rule, onCancel, onSave }) {
  const [draftConditions, setDraftConditions] = useState(rule.conditions)
  const [period, setPeriod] = useState(rule.period || '近7天')
  const [downgradeDays, setDowngradeDays] = useState(rule.downgrade?.days || 7)

  const updateCondition = (key, patch) => {
    setDraftConditions((current) => current.map((condition) => (condition.key === key ? { ...condition, ...patch } : condition)))
  }

  const saveRule = () => {
    onSave({
      ...rule,
      period,
      conditions: draftConditions,
      downgrade: rule.downgrade
        ? {
            ...rule.downgrade,
            days: downgradeDays,
            label: `连续 ${downgradeDays} 天${rule.downgrade.trigger} → 自动降级为「${rule.downgrade.target}」`,
          }
        : rule.downgrade,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 px-4">
      <section className="shrink-0 rounded-xl bg-white shadow-2xl" style={{ width: '680px', maxWidth: '720px' }}>
        <div className="border-b border-slate-100 px-5 py-4">
          <div className="mx-auto max-w-[460px]">
            <h2 className="text-[19px] font-bold text-slate-950">配置「{rule.title}」判断条件</h2>
            <p className="mt-1 text-[13px] leading-5 text-slate-500">
              满足任一条件时，司机将被标记为{rule.title.replace('司机', '')}。
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-[460px] space-y-5 px-5 py-5">
          <section>
            <div className="mb-2 text-[13px] font-bold text-slate-500">统计周期</div>
            <select
              className="h-9 w-36 rounded-lg border border-slate-300 bg-white px-3 text-[13px] font-semibold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
            >
              <option>近7天</option>
              <option>近14天</option>
              <option>近30天</option>
            </select>
          </section>

          <section>
            <div className="mb-2 text-[13px] font-bold text-slate-500">升级规则</div>
            <div className="space-y-2">
              {draftConditions.map((condition) => (
                <div key={condition.key} className="flex h-10 items-center rounded-lg border border-slate-200 bg-white px-3">
                  <label className="flex flex-1 items-center gap-3 text-[14px] font-semibold text-slate-800">
                    <input
                      checked={condition.enabled}
                      className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      type="checkbox"
                      onChange={(event) => updateCondition(condition.key, { enabled: event.target.checked })}
                    />
                    <span>{condition.label}</span>
                    <span className="text-slate-400">≥</span>
                  </label>
                  <input
                    className="h-8 w-[68px] rounded-md border border-slate-300 bg-white px-2 text-center text-[14px] font-bold text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-400"
                    disabled={!condition.enabled}
                    min="0"
                    type="number"
                    value={condition.threshold}
                    onChange={(event) => updateCondition(condition.key, { threshold: Number(event.target.value) })}
                  />
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-2 text-[13px] font-bold text-slate-500">降级规则</div>
            <div className="rounded-xl bg-slate-50 px-3 py-3">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-slate-700">
                <span>若连续</span>
                <input
                  className="h-8 w-[64px] rounded-md border border-slate-300 bg-white px-2 text-center text-[14px] font-bold text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  min="0"
                  type="number"
                  value={downgradeDays}
                  onChange={(event) => setDowngradeDays(Number(event.target.value))}
                />
                <span>天{rule.downgrade.trigger} → 自动降级为「{rule.downgrade.target}」</span>
              </div>
            </div>
          </section>
        </div>

        <div className="border-t border-slate-100 px-5 py-3.5">
          <div className="mx-auto flex max-w-[460px] justify-end gap-2">
            <button className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-[14px] font-bold text-slate-700 hover:bg-slate-50" type="button" onClick={onCancel}>
              取消
            </button>
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-[14px] font-bold text-white hover:bg-blue-700" type="button" onClick={saveRule}>
              应用
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function SafetyRulesPage() {
  const [driverRules, setDriverRules] = useState(initialDriverRules)
  const [eventRules, setEventRules] = useState(initialEventRules)
  const [editingRule, setEditingRule] = useState(null)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [categoryFilter, setCategoryFilter] = useState('全部风险大类')
  const [severityFilter, setSeverityFilter] = useState('全部风险等级')
  const [enabledFilter, setEnabledFilter] = useState('全部状态')

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      if (!hasUnsavedChanges) return
      event.preventDefault()
      event.returnValue = '当前修改尚未保存，是否离开？'
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [hasUnsavedChanges])

  const updateEventRule = (index, patch) => {
    setEventRules((current) => current.map((rule, ruleIndex) => (ruleIndex === index ? { ...rule, ...patch } : rule)))
    setHasUnsavedChanges(true)
  }

  const saveDriverRule = (nextRule) => {
    setDriverRules((current) => current.map((rule) => (rule.key === nextRule.key ? nextRule : rule)))
    setHasUnsavedChanges(true)
    setEditingRule(null)
  }

  const handleSaveRules = () => {
    console.log('save safety rules:', { driverRules, eventRules })
    setHasUnsavedChanges(false)
  }

  const filteredEventRules = eventRules.filter((rule) => {
    const matchesCategory = categoryFilter === '全部风险大类' || rule.category === categoryFilter
    const matchesSeverity = severityFilter === '全部风险等级' || rule.severity === severityFilter
    const matchesEnabled =
      enabledFilter === '全部状态' ||
      (enabledFilter === '已启用' && rule.enabled) ||
      (enabledFilter === '已停用' && !rule.enabled)

    return matchesCategory && matchesSeverity && matchesEnabled
  })

  return (
    <div className="space-y-6">
      <Card title="司机状态规则">
        <div className="border-b border-slate-100 px-5 py-4">
          <div className="rounded-xl bg-slate-50 px-4 py-3 text-[14px] leading-6 text-slate-600">
            <span className="font-bold text-slate-950">规则优先级：</span>
            <span className="font-semibold text-slate-800">需关注 &gt; 观察中 &gt; 正常</span>
            <div className="text-[13px] text-slate-500">司机同时满足多个规则时，自动归类至更高风险状态。</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-5 p-5">
          {driverRules.map((rule) => (
            <RuleCard key={rule.key} rule={rule} onEdit={setEditingRule} />
          ))}
        </div>
      </Card>

      <Card title="事件风险等级规则">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <select
              className="h-10 w-[220px] rounded-lg border border-slate-300 bg-white px-3 text-[14px] font-semibold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
            >
              <option>全部风险大类</option>
              <option>分心驾驶</option>
              <option>激烈驾驶</option>
              <option>安全规范违规</option>
              <option>超速</option>
              <option>碰撞事故</option>
              <option>交通标志与信号</option>
            </select>
            <select
              className="h-10 w-[220px] rounded-lg border border-slate-300 bg-white px-3 text-[14px] font-semibold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              value={severityFilter}
              onChange={(event) => setSeverityFilter(event.target.value)}
            >
              <option>全部风险等级</option>
              <option>高风险</option>
              <option>中风险</option>
              <option>低风险</option>
            </select>
            <select
              className="h-10 w-[220px] rounded-lg border border-slate-300 bg-white px-3 text-[14px] font-semibold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              value={enabledFilter}
              onChange={(event) => setEnabledFilter(event.target.value)}
            >
              <option>全部状态</option>
              <option>已启用</option>
              <option>已停用</option>
            </select>
          </div>
          <button
            className={`h-10 rounded-lg px-5 text-[14px] font-bold shadow-sm transition ${
              hasUnsavedChanges ? 'bg-blue-600 text-white ring-2 ring-blue-100 hover:bg-blue-700' : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
            type="button"
            onClick={handleSaveRules}
          >
            保存规则
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] table-fixed border-collapse text-left">
            <thead>
              <tr className="bg-slate-50 text-[14px] font-semibold text-slate-500">
                <th className="px-5 py-3">事件类型</th>
                <th className="px-5 py-3">风险大类</th>
                <th className="px-5 py-3">风险等级</th>
                <th className="px-5 py-3">是否启用</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[14px]">
              {filteredEventRules.map((rule) => {
                const index = eventRules.findIndex((item) => item.eventType === rule.eventType)
                return (
                <tr key={rule.eventType} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-semibold text-slate-950">{rule.eventType}</td>
                  <td className="px-5 py-4 font-semibold text-slate-900">{rule.category}</td>
                  <td className="px-5 py-4">
                    <select
                      className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-[13px] font-semibold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      value={rule.severity}
                      onChange={(event) => updateEventRule(index, { severity: event.target.value })}
                    >
                      <option>高风险</option>
                      <option>中风险</option>
                      <option>低风险</option>
                    </select>
                  </td>
                  <td className="px-5 py-4">
                    <Switch checked={rule.enabled} onChange={(enabled) => updateEventRule(index, { enabled })} />
                  </td>
                </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {editingRule && <EditRuleModal rule={editingRule} onCancel={() => setEditingRule(null)} onSave={saveDriverRule} />}
    </div>
  )
}
