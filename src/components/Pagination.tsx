// Props: current page number, total pages available, and a callback to change the page
interface PaginationProps {
  currentPage: number
  totalPages: number
  onChange: (page: number) => void
}

// Renders pagination controls with Prev/Next buttons and numbered page buttons
// Uses ellipsis (...) for large page ranges, showing only pages near the current page
export function Pagination({ currentPage, totalPages, onChange }: PaginationProps) {
  // Don't render anything if there's only one page (no pagination needed)
  if (totalPages <= 1) return null

  // Build the list of page numbers and ellipsis markers to display
  // Always shows first page, last page, and pages adjacent to the current page
  const pages: (number | '...')[] = []
  for (let i = 1; i <= totalPages; i++) {
    // Include the first page, last page, or any page within 1 of the current page
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      pages.push(i)
    // Add an ellipsis if the previous entry wasn't already an ellipsis (avoid duplicates)
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...')
    }
  }

  return (
    // Flex container that spreads the page info text and buttons to opposite ends
    <div className="flex items-center justify-between pt-4">
      {/* Display "Page X of Y" text on the left side */}
      <span className="text-sm text-gray-500">
        Page {currentPage} of {totalPages}
      </span>
      {/* Container for the Prev, numbered page, and Next buttons */}
      <div className="flex gap-1">
        {/* Previous page button — disabled when already on the first page */}
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onChange(currentPage - 1)} // Go to the previous page
          className="rounded-md border border-gray-300 px-3 py-1 text-sm enabled:hover:bg-gray-100 disabled:opacity-40 cursor-pointer disabled:cursor-default"
        >
          Prev
        </button>
        {/* Render each page number or ellipsis */}
        {pages.map((p, i) =>
          // Render ellipsis as a non-clickable span
          p === '...' ? (
            <span key={`ellipsis-${i}`} className="px-2 py-1 text-sm text-gray-400">
              ...
            </span>
          ) : (
            // Render a clickable page number button — active page is highlighted in blue
            <button
              key={p}
              type="button"
              onClick={() => onChange(p)} // Navigate to the clicked page number
              className={`rounded-md px-3 py-1 text-sm cursor-pointer ${
                // Blue filled style for the current page, outlined style for other pages
                p === currentPage
                  ? 'bg-blue-600 text-white'
                  : 'border border-gray-300 hover:bg-gray-100'
              }`}
            >
              {p}
            </button>
          ),
        )}
        {/* Next page button — disabled when already on the last page */}
        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onChange(currentPage + 1)} // Go to the next page
          className="rounded-md border border-gray-300 px-3 py-1 text-sm enabled:hover:bg-gray-100 disabled:opacity-40 cursor-pointer disabled:cursor-default"
        >
          Next
        </button>
      </div>
    </div>
  )
}
