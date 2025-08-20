import React, { Suspense } from 'react'
const Legacy = React.lazy(() => import('@/leadgen/updated_app.js').catch(() => ({
  default: () => (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-2">Legacy app not found</h2>
      <p className="text-blue-gray-600">
        I couldn't find <code>src/leadgen/updated_app.js</code> or it didn't export a default component.
        Make sure your original <code>updated_app.js</code> is inside <code>src/leadgen/</code>.
      </p>
    </div>
  )
})))
export default function LegacyApp() {
  return <Suspense fallback={<div className="p-6 text-blue-gray-500">Loading legacy app...</div>}><Legacy /></Suspense>
}
