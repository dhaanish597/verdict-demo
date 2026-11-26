import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import flagsmith from '@flagsmith/flagsmith'
import { FlagsmithProvider } from '@flagsmith/flagsmith/react'
import App from './App'
import './index.css'

const environmentID = import.meta.env.VITE_FLAGSMITH_ENVIRONMENT_KEY ?? ''
const api = import.meta.env.VITE_FLAGSMITH_API_URL || undefined

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FlagsmithProvider
      flagsmith={flagsmith}
      options={{
        environmentID,
        api,
        enableEvents: false,
      }}
    >
      <App />
    </FlagsmithProvider>
  </StrictMode>,
)
