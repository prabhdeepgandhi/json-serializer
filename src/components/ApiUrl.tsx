// Props: the current URL value and a callback to update it
interface ApiUrlProps {
  url: string
  onChange: (url: string) => void
  onSubmit: () => void
}

// Editable URL input that shows the HTTP method (GET) alongside the full API URL
// User can type a custom URL and press Enter to fetch from it
export function ApiUrl({ url, onChange, onSubmit }: ApiUrlProps) {
  return (
    // Container styled as a pill with a gray background and monospace font
    <form
      onSubmit={(e) => {
        // Prevent page reload on form submit
        e.preventDefault()
        // Notify parent to trigger a fetch with the current URL
        onSubmit()
      }}
      className="flex items-center gap-2 rounded-md bg-gray-100 px-4 py-2 text-sm font-mono"
    >
      {/* Display the HTTP method label */}
      <span className="font-semibold text-gray-500">GET</span>
      {/* Editable text input for the URL */}
      <input
        type="text"
        value={url}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 bg-transparent text-blue-600 outline-none placeholder-gray-400"
        placeholder="Enter API URL..."
      />
      {/* Submit button to trigger fetch */}
      <button
        type="submit"
        className="rounded bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
      >
        Fetch
      </button>
    </form>
  )
}
