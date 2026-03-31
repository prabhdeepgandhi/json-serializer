// Generic record type representing a single row of JSON data from any API endpoint
export type JsonRecord = Record<string, unknown>

// Shape of each endpoint option available in the selector
export interface Endpoint {
  label: string // Display name shown in the UI button
  path: string // URL path appended to BASE_URL for the fetch request
}

// List of all available JSONPlaceholder API endpoints the user can query
export const ENDPOINTS: Endpoint[] = [
  { label: 'Users', path: '/users' },
  { label: 'Posts', path: '/posts' },
  { label: 'Comments', path: '/comments' },
  { label: 'Albums', path: '/albums' },
  { label: 'Photos', path: '/photos' },
  { label: 'Todos', path: '/todos' },
]

// Base URL for the JSONPlaceholder dummy API used across all fetch calls
export const BASE_URL = 'https://jsonplaceholder.typicode.com'
