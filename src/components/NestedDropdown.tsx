// Import useState to track whether the dropdown is open or closed
import { useState } from 'react'

// Props: a label for the toggle button and the nested data object to display
interface NestedDropdownProps {
  label: string
  data: Record<string, unknown>
}

// Type guard that checks if a value is a plain object (not null, not an array)
// Used to determine if a value should be rendered as a nested dropdown
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

// Renders a collapsible dropdown for nested object data within a table cell
// Recursively renders NestedDropdown for any nested objects found inside the data
export function NestedDropdown({ label, data }: NestedDropdownProps) {
  // Track whether the dropdown content is visible
  const [open, setOpen] = useState(false)

  return (
    <div>
      {/* Toggle button that shows/hides the nested data */}
      <button
        type="button"
        onClick={() => setOpen(!open)} // Toggle the open state on click
        className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
      >
        {/* Arrow indicator that rotates 90 degrees when the dropdown is open */}
        <span className={`inline-block transition-transform ${open ? 'rotate-90' : ''}`}>
          ▶
        </span>
        {/* Display the label (e.g. "address", "company", "geo") */}
        {label}
      </button>
      {/* Only render the content panel when the dropdown is open */}
      {open && (
        // Indented container with a border and light background for the nested key-value pairs
        <div className="mt-1 ml-4 rounded border border-gray-200 bg-gray-50 p-2 text-sm">
          {/* Iterate over each key-value pair in the data object */}
          {Object.entries(data).map(([key, value]) =>
            // If the value is itself an object, render a nested NestedDropdown recursively
            isRecord(value) ? (
              <div key={key} className="mt-1">
                <NestedDropdown label={key} data={value} />
              </div>
            ) : (
              // Otherwise, render the key-value pair as a simple label: value row
              <div key={key} className="flex gap-2 py-0.5">
                <span className="font-medium text-gray-600">{key}:</span>
                <span className="text-gray-900">{String(value)}</span>
              </div>
            ),
          )}
        </div>
      )}
    </div>
  )
}
