// Import useState for state management and useEffect for syncing to localStorage
import { useState, useEffect } from 'react'

// Custom hook that persists state in the browser's localStorage
// Generic type T allows any serializable value to be stored
export function useLocalStorage<T>(key: string, initialValue: T) {
  // Initialize state with a lazy initializer that reads from localStorage on first render
  const [value, setValue] = useState<T>(() => {
    try {
      // Try to read an existing value from localStorage using the provided key
      const stored = localStorage.getItem(key)
      // If a value exists, parse it from JSON; otherwise use the provided initial value
      return stored ? (JSON.parse(stored) as T) : initialValue
    } catch {
      // If reading or parsing fails (e.g. corrupted data), fall back to the initial value
      return initialValue
    }
  })

  // Sync the current value to localStorage whenever the key or value changes
  useEffect(() => {
    // Serialize the value as JSON and store it under the given key
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  // Return the value and setter as a readonly tuple, matching useState's return signature
  return [value, setValue] as const
}
