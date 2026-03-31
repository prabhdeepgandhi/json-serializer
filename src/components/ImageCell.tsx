// Import useState to track whether the image failed to load
import { useState } from 'react'

// Props: the image source URL and alt text for accessibility
interface ImageCellProps {
  src: string
  alt: string
}

// Renders an image thumbnail in a table cell
// If the image fails to load (e.g. placeholder service is down), falls back to a clickable URL link
export function ImageCell({ src, alt }: ImageCellProps) {
  // Track whether the image encountered a load error
  const [failed, setFailed] = useState(false)

  // If the image failed to load, render a fallback link so the user can still access the URL
  if (failed) {
    return (
      <a
        href={src}
        target="_blank" // Open in a new tab
        rel="noreferrer" // Security: prevent opener access
        className="text-blue-600 hover:underline text-xs break-all" // Small text, allow URL to wrap
      >
        {src}
      </a>
    )
  }

  // Render the image as a small rounded thumbnail
  return (
    <img
      src={src}
      alt={alt}
      className="h-10 w-10 rounded object-cover" // 40x40 pixel rounded thumbnail, cover-fit
      loading="lazy" // Defer loading until the image is near the viewport
      onError={() => setFailed(true)} // Switch to fallback link if the image fails to load
    />
  )
}
