// Import the custom hook that fetches JSON data from a URL
import { useFetch } from '../hooks/useFetch'
// Import the custom hook that handles client-side pagination of an array
import { usePagination } from '../hooks/usePagination'
// Import the component that renders expandable dropdowns for nested object data
import { NestedDropdown } from './NestedDropdown'
// Import the component that renders image thumbnails with fallback
import { ImageCell } from './ImageCell'
// Import the pagination controls component (Prev/Next buttons and page numbers)
import { Pagination } from './Pagination'
// Import the generic JSON record type (type-only import)
import type { JsonRecord } from '../types'

// Type guard that checks if a value is a plain object (not null, not an array)
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

// Regex pattern to identify column keys that likely contain image URLs
const IMAGE_KEY_PATTERN = /url|image|photo|thumbnail|avatar|icon/i

// Checks if a column key + value pair represents an image URL
// The key must match the image pattern and the value must be an HTTP(S) URL string
function isImageUrl(key: string, value: unknown): boolean {
  if (typeof value !== 'string') return false
  if (!IMAGE_KEY_PATTERN.test(key)) return false
  return value.startsWith('http://') || value.startsWith('https://')
}

// Shape of the categorized columns object returned by deriveColumns
interface Columns {
  flat: string[] // Columns with primitive values (text, numbers, booleans)
  image: string[] // Columns containing image URLs
  nested: string[] // Columns containing nested objects
}

// Analyzes the first row of data to categorize each column as flat, image, or nested
// This determines how each column is rendered in the table
function deriveColumns(data: JsonRecord[]): Columns {
  // Return empty arrays if there's no data to analyze
  if (data.length === 0) return { flat: [], image: [], nested: [] }
  // Use the first row as a representative sample of the data structure
  const first = data[0]
  const flat: string[] = []
  const image: string[] = []
  const nested: string[] = []
  // Iterate over each key in the first row and categorize it
  for (const key of Object.keys(first)) {
    if (isRecord(first[key])) {
      // If the value is an object, it will be rendered as an expandable dropdown
      nested.push(key)
    } else if (isImageUrl(key, first[key])) {
      // If the key matches image patterns and value is a URL, render as an image
      image.push(key)
    } else {
      // All other values are rendered as plain text
      flat.push(key)
    }
  }
  return { flat, image, nested }
}

// Props: the full URL to fetch data from
interface DataTableProps {
  url: string
}

// Main data table component that fetches data from the API, paginates it,
// and renders it in a table with appropriate column types (text, image, nested dropdown)
export function DataTable({ url }: DataTableProps) {
  // Fetch data from the provided URL, returns data array, loading flag, and error
  const { data, loading, error } = useFetch(url)
  // Paginate the fetched data into pages of 10 items each
  const { page, currentPage, totalPages, setCurrentPage } = usePagination(data)
  // Categorize columns from the full dataset to determine how to render each one
  const { flat, image, nested } = deriveColumns(data)

  // Show a loading message while the fetch is in progress
  if (loading) {
    return <p className="text-gray-500">Loading...</p>
  }

  // Show an error message if the fetch failed
  if (error) {
    return <p className="text-red-600">Error: {error}</p>
  }

  // Show a message if the API returned an empty array
  if (data.length === 0) {
    return <p className="text-gray-500">No data.</p>
  }

  return (
    <div>
      {/* Scrollable container for the table with rounded borders */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 bg-white text-sm">
          {/* Table header row with column names */}
          <thead className="bg-gray-50">
            <tr>
              {/* Render a header cell for each column: flat first, then image, then nested */}
              {[...flat, ...image, ...nested].map((col) => (
                <th
                  key={col}
                  className="px-4 py-3 text-left font-semibold text-gray-700 capitalize"
                >
                  {/* Display the column key as the header, auto-capitalized via Tailwind */}
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          {/* Table body: render only the current page's rows (not the full dataset) */}
          <tbody className="divide-y divide-gray-100">
            {page.map((row, i) => (
              // Use the row's id as the key if available, otherwise fall back to the index
              <tr key={String(row['id'] ?? i)} className="hover:bg-gray-50">
                {/* Render flat (text) columns as plain text cells */}
                {flat.map((col) => (
                  <td key={col} className="px-4 py-3 whitespace-nowrap">
                    {/* Convert the value to a string; use empty string if null/undefined */}
                    {String(row[col] ?? '')}
                  </td>
                ))}
                {/* Render image columns using the ImageCell component (thumbnail with fallback) */}
                {image.map((col) => (
                  <td key={col} className="px-4 py-3">
                    <ImageCell
                      src={String(row[col])} // The image URL
                      alt={String(row['title'] ?? col)} // Use the row's title for alt text, or the column name
                    />
                  </td>
                ))}
                {/* Render nested object columns as expandable dropdowns */}
                {nested.map((col) => (
                  <td key={col} className="px-4 py-3 align-top">
                    <NestedDropdown
                      label={col} // The column key shown as the toggle label
                      data={row[col] as Record<string, unknown>} // The nested object data
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Render pagination controls below the table */}
      <Pagination
        currentPage={currentPage} // The active page number
        totalPages={totalPages} // Total number of pages
        onChange={setCurrentPage} // Callback to navigate to a different page
      />
    </div>
  )
}
