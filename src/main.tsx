// Import React's StrictMode to enable additional development warnings and checks
import { StrictMode } from 'react'
// Import createRoot for React 19's concurrent rendering API
import { createRoot } from 'react-dom/client'
// Import the root App component
import { App } from './App'
// Import global CSS file that contains Tailwind directives
import './index.css'

// Find the root DOM element and create a React root, then render the App wrapped in StrictMode
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
