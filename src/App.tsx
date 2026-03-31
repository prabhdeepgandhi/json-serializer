// Import useState hook to manage the URL and active fetch URL
import { useState } from 'react'
// Import the page layout wrapper component
import { Layout } from './components/Layout'
// Import the button group for switching between API endpoints
import { EndpointSelector } from './components/EndpointSelector'
// Import the editable URL input component
import { ApiUrl } from './components/ApiUrl'
// Import the main data table that fetches and renders API data with pagination
import { DataTable } from './components/DataTable'
// Import the list of available endpoints and base URL
import { ENDPOINTS, BASE_URL } from './types'

export function App() {
  // The URL shown in the editable input (updates as user types or selects an endpoint)
  const [url, setUrl] = useState(`${BASE_URL}${ENDPOINTS[0].path}`)
  // The URL currently being fetched (only updates on endpoint click or Enter/Fetch)
  const [fetchUrl, setFetchUrl] = useState(url)

  // When an endpoint button is clicked, update both the input and trigger a fetch
  const handleEndpointChange = (path: string) => {
    const newUrl = `${BASE_URL}${path}`
    setUrl(newUrl)
    setFetchUrl(newUrl)
  }

  return (
    // Wrap everything in the Layout component with a page title
    <Layout title="API Explorer">
      {/* Vertical stack with spacing between the selector, URL input, and table */}
      <div className="space-y-4">
        {/* Render endpoint buttons; when clicked, update the URL and fetch */}
        <EndpointSelector selected={url.replace(BASE_URL, '')} onChange={handleEndpointChange} />
        {/* Editable URL input; typing updates the input, Enter/Fetch triggers the fetch */}
        <ApiUrl url={url} onChange={setUrl} onSubmit={() => setFetchUrl(url)} />
        {/* Render the data table; key={fetchUrl} forces remount (resets pagination) on new fetch */}
        <DataTable key={fetchUrl} url={fetchUrl} />
      </div>
    </Layout>
  )
}
