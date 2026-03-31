// Import useState for tracking current page and useMemo for memoizing the sliced page data
import { useState, useMemo } from 'react'

// Number of items to display per page
const PAGE_SIZE = 10

// Shape of the return value from the usePagination hook
interface UsePaginationResult<T> {
  page: T[] // The current page's slice of items
  currentPage: number // The active page number (1-indexed)
  totalPages: number // Total number of pages based on items length
  setCurrentPage: (page: number) => void // Function to navigate to a specific page
}

// Generic client-side pagination hook that slices an array into pages
// The parent component uses key={path} to remount and reset pagination when data source changes
export function usePagination<T>(items: T[]): UsePaginationResult<T> {
  // Track which page the user is currently viewing, starting at page 1
  const [currentPage, setCurrentPage] = useState(1)

  // Calculate total pages, ensuring at least 1 page even if the array is empty
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE))

  // Clamp currentPage to the valid range so it doesn't exceed totalPages
  // (e.g. if items shrink and current page is now beyond the last page)
  const safePage = Math.min(currentPage, totalPages)

  // Memoize the sliced page array to avoid recalculating on every render
  // Only recomputes when the items array or the safe page number changes
  const page = useMemo(() => {
    // Calculate the starting index for the current page slice
    const start = (safePage - 1) * PAGE_SIZE
    // Return only the items for the current page (up to PAGE_SIZE items)
    return items.slice(start, start + PAGE_SIZE)
  }, [items, safePage])

  // Return the paginated data and controls for the consuming component
  return { page, currentPage: safePage, totalPages, setCurrentPage }
}
