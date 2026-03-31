// Import useEffect for side effects and useReducer for state management
import { useEffect, useReducer } from 'react'
// Import the generic JSON record type (type-only import since it's only used as a type)
import type { JsonRecord } from '../types'

// Shape of the hook's internal state: the fetched data array, loading flag, and error message
interface State {
  data: JsonRecord[]
  loading: boolean
  error: string | null
}

// Discriminated union of all possible actions the reducer can handle
type Action =
  | { type: 'start' } // Dispatched when a new fetch begins
  | { type: 'success'; data: JsonRecord[] } // Dispatched when fetch succeeds with data
  | { type: 'failure'; error: string } // Dispatched when fetch fails with an error message

// Pure reducer function that returns new state based on the dispatched action
// Uses useReducer instead of multiple useState calls to avoid the lint rule
// against calling setState synchronously inside useEffect
function reducer(_state: State, action: Action): State {
  switch (action.type) {
    case 'start':
      // Reset to loading state: clear previous data and errors
      return { data: [], loading: true, error: null }
    case 'success':
      // Store the fetched data and mark loading as complete
      return { data: action.data, loading: false, error: null }
    case 'failure':
      // Store the error message and mark loading as complete
      return { data: [], loading: false, error: action.error }
  }
}

// Custom hook that fetches JSON array data from a given URL
// Re-fetches automatically whenever the URL changes
export function useFetch(url: string): State {
  // Initialize the reducer with loading=true so the UI shows a loading state immediately
  const [state, dispatch] = useReducer(reducer, {
    data: [],
    loading: true,
    error: null,
  })

  // Run the fetch as a side effect whenever the URL changes
  useEffect(() => {
    // Create an AbortController so we can cancel the request if the URL changes or component unmounts
    const controller = new AbortController()
    // Signal to the reducer that a new fetch is starting (resets state)
    dispatch({ type: 'start' })

    // Perform the actual HTTP GET request with the abort signal attached
    fetch(url, { signal: controller.signal })
      .then((res) => {
        // If the response status is not 2xx, throw an error with the HTTP status code
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        // Parse the response body as a JSON array of records
        return res.json() as Promise<JsonRecord[]>
      })
      .then((result) => {
        // On success, dispatch the data to update state
        dispatch({ type: 'success', data: result })
      })
      .catch((err: unknown) => {
        // If the request was aborted (e.g. URL changed), silently ignore — don't update state
        if (err instanceof DOMException && err.name === 'AbortError') return
        // For all other errors, dispatch the error message to display in the UI
        dispatch({
          type: 'failure',
          error: err instanceof Error ? err.message : 'Failed to fetch',
        })
      })

    // Cleanup function: abort the in-flight request when URL changes or component unmounts
    return () => controller.abort()
  }, [url]) // Re-run this effect whenever the URL prop changes

  // Return the current state (data, loading, error) to the consuming component
  return state
}
