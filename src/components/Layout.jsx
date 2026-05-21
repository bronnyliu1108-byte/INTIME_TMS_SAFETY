const safetyItems = [
  { key: 'inbox', label: '安全收件箱', icon: InboxIcon },
  { key: 'performance', label: '司机表现', icon: UserIcon },
  { key: 'rules', label: '安全规则', icon: RulesIcon },
]

function LogoIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 3 5 6v5c0 5 3.4 8.2 7 10 3.6-1.8 7-5 7-10V6l-7-3Z" />
      <path d="m9.5 12 1.7 1.7 3.8-4" />
    </svg>
  )
}

function SafetyIcon() {
  return <path d="M12 3 5 6v5c0 5 3.4 8.2 7 10 3.6-1.8 7-5 7-10V6l-7-3Z" />
}

function InboxIcon() {
  return <path d="M4 4h16v12h-4l-2 3h-4l-2-3H4V4Z" />
}

function UserIcon() {
  return <><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" /><path d="M4 21a8 8 0 0 1 16 0" /></>
}

function RulesIcon() {
  return <><path d="M6 4h12" /><path d="M6 9h12" /><path d="M6 14h8" /><path d="M6 19h5" /></>
}

export default function Layout({ page, title, onPageChange, children }) {
  const active = safetyItems.find((item) => item.key === page)
  const pageTitle = title || active?.label || '安全管理'

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-30 w-[220px] border-r border-slate-200 bg-white">
        <div className="flex h-16 items-center gap-3 border-b border-slate-100 px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
            <LogoIcon />
          </div>
          <div className="text-[16px] font-bold text-slate-950">TMS 安全管理</div>
        </div>

        <nav className="px-4 py-7">
          <div className="mb-5 flex items-center gap-3 px-3 text-[15px] font-semibold text-slate-700">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2">
              <SafetyIcon />
            </svg>
            安全
          </div>
          <div className="space-y-3">
            {safetyItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onPageChange(item.key)}
                  className={`flex h-12 w-full items-center gap-3 rounded-lg px-4 text-left text-[15px] font-semibold ${
                    page === item.key ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                    <Icon />
                  </svg>
                  {item.label}
                </button>
              )
            })}
          </div>
        </nav>
      </aside>

      <div className="pl-[220px]">
        <header className="flex h-16 items-center border-b border-slate-200 bg-white px-8">
          <h1 className="text-[24px] font-bold text-slate-950">{pageTitle}</h1>
        </header>
        <main className="w-full px-6 py-6 xl:px-8">{children}</main>
      </div>
    </div>
  )
}
