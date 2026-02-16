'use client'
export default function Header() {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <h1 className="text-2xl font-bold">🎯 Nested Layouts Demo</h1>
        <p className="text-blue-100 text-sm mt-1">Root Layout - Appears on ALL pages</p>
      </div>
    </header>
  )
}