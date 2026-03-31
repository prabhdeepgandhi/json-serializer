// Import the list of available API endpoints from shared types
import { ENDPOINTS } from '../types'

// Props: the currently selected endpoint path and a callback to change it
interface EndpointSelectorProps {
  selected: string
  onChange: (path: string) => void
}

// Renders a row of buttons for each available API endpoint
// The selected endpoint is highlighted in blue; others have a neutral style
export function EndpointSelector({ selected, onChange }: EndpointSelectorProps) {
  return (
    // Flex container that wraps buttons and adds gap spacing between them
    <div className="flex flex-wrap gap-2">
      {/* Map over each endpoint to create a button */}
      {ENDPOINTS.map((ep) => (
        <button
          key={ep.path} // Use the unique path as the React key
          type="button"
          onClick={() => onChange(ep.path)} // Notify parent of the newly selected endpoint path
          className={`rounded-md px-3 py-1.5 text-sm font-medium cursor-pointer transition-colors ${
            // Apply blue filled style for the active endpoint, outlined style for inactive ones
            selected === ep.path
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
          }`}
        >
          {/* Display the human-readable endpoint label (e.g. "Users", "Posts") */}
          {ep.label}
        </button>
      ))}
    </div>
  )
}
