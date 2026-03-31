// Import ReactNode type for typing the children prop
import type { ReactNode } from 'react'

// Props for the Layout component: a page title and child content
interface LayoutProps {
  title: string
  children: ReactNode
}

// Page layout wrapper that provides a consistent header and centered content area
export function Layout({ title, children }: LayoutProps) {
  return (
    // Full-height container with a light gray background and dark text
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Page header with a white background, bottom border, and the page title */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-xl font-semibold">{title}</h1>
      </header>
      {/* Main content area, centered horizontally with a max width and padding */}
      <main className="max-w-4xl mx-auto p-6">
        {children}
      </main>
    </div>
  )
}
