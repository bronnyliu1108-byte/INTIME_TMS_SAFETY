import { useState } from 'react'
import Layout from './components/Layout.jsx'
import DriverDetailPage from './pages/DriverDetailPage.jsx'
import EventDetailPage from './pages/EventDetailPage.jsx'
import InboxPage from './pages/InboxPage.jsx'
import PerformancePage from './pages/PerformancePage.jsx'
import SafetyRulesPage from './pages/SafetyRulesPage.jsx'

export default function App() {
  const [page, setPage] = useState('inbox')
  const [selectedDriver, setSelectedDriver] = useState(null)
  const [selectedEvent, setSelectedEvent] = useState(null)

  const switchPage = (nextPage) => {
    setPage(nextPage)
    if (nextPage !== 'driverDetail') setSelectedDriver(null)
    if (nextPage !== 'eventDetail') setSelectedEvent(null)
  }

  return (
    <Layout
      page={page}
      title={page === 'driverDetail' ? '司机详情' : page === 'eventDetail' ? '事件详情' : undefined}
      onPageChange={switchPage}
    >
      {page === 'inbox' && (
        <InboxPage
          onOpenEvent={(event) => {
            setSelectedEvent(event)
            setPage('eventDetail')
          }}
        />
      )}
      {page === 'performance' && (
        <PerformancePage
          onOpenDriver={(driver) => {
            setSelectedDriver(driver)
            setPage('driverDetail')
          }}
        />
      )}
      {page === 'rules' && (
        <SafetyRulesPage />
      )}
      {page === 'driverDetail' && (
        <DriverDetailPage driver={selectedDriver} onBack={() => switchPage('performance')} />
      )}
      {page === 'eventDetail' && (
        <EventDetailPage event={selectedEvent} onBack={() => switchPage('inbox')} />
      )}
    </Layout>
  )
}
