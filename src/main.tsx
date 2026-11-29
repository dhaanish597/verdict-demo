import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import flagsmith from '@flagsmith/flagsmith'
import { FlagsmithProvider } from '@flagsmith/flagsmith/react'
import App from './App'
import { getVisitorId } from './lib/visitor'
import './index.css'

const environmentID = import.meta.env.VITE_FLAGSMITH_ENVIRONMENT_KEY ?? ''
const api = import.meta.env.VITE_FLAGSMITH_API_URL || undefined
const eventsApiUrl = import.meta.env.VITE_FLAGSMITH_EVENTS_URL || undefined
const visitorId = getVisitorId()

window.addEventListener('pagehide', () => {
  void flagsmith.flushEvents()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FlagsmithProvider
      flagsmith={flagsmith}
      options={{
        environmentID,
        api,
        identity: visitorId,
        enableEvents: true,
        eventProcessorConfig: eventsApiUrl ? { eventsApiUrl } : undefined,
      }}
    >
      <App />
    </FlagsmithProvider>
  </StrictMode>,
)
