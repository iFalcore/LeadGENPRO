import React, { useEffect, useState } from 'react'
import { Card, CardBody, Typography } from '@material-tailwind/react'
function fmt(ts) { try { return new Date(ts).toLocaleString() } catch { return '' } }
export default function Activity() {
  const [items, setItems] = useState([])
  useEffect(() => { const data = JSON.parse(localStorage.getItem('lgp.activity') || '[]'); setItems(data) }, [])
  return (
    <Card><CardBody>
      <Typography variant="h6" className="mb-4">Recent Searches</Typography>
      <div className="divide-y divide-blue-gray-50 dark:divide-blue-gray-700">
        {items.length === 0 && <Typography className="text-blue-gray-500">No activity yet.</Typography>}
        {items.map((it, i) => (
          <div key={i} className="py-3 flex items-center justify-between">
            <div>
              <Typography className="font-medium">{it.q}</Typography>
              <Typography variant="small" className="text-blue-gray-500">{fmt(it.at)}</Typography>
            </div>
            <Typography variant="small" className="text-blue-gray-500">{it.count ?? 0} results</Typography>
          </div>
        ))}
      </div>
    </CardBody></Card>
  )
}
