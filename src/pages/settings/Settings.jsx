import React, { useEffect, useState } from 'react'
import { Card, CardBody, Typography } from '@material-tailwind/react'
import { get } from '@/services/api.js'
export default function Settings() {
  const [apiBase] = useState(import.meta.env.VITE_API_URL || '(not set)')
  const [ping, setPing] = useState('...')
  useEffect(() => { (async () => { try { const r = await get('/status'); setPing(r?.status || 'OK') } catch { setPing('unreachable') } })() }, [])
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card><CardBody>
        <Typography variant="h6" className="mb-2">Environment</Typography>
        <Typography variant="small" className="text-blue-gray-500">API Base URL</Typography>
        <Typography className="font-mono">{apiBase}</Typography>
        <Typography variant="small" className="text-blue-gray-500 mt-2">Ping</Typography>
        <Typography className="font-mono">{ping}</Typography>
      </CardBody></Card>
      <Card><CardBody>
        <Typography variant="h6" className="mb-2">Tips</Typography>
        <ul className="list-disc pl-5 text-blue-gray-700 dark:text-blue-gray-200 space-y-1">
          <li>Use httpOnly cookies if your backend supports them.</li>
          <li>Enable CORS for http://localhost:5173 during local dev.</li>
          <li>Set proper rate limits on search endpoints.</li>
        </ul>
      </CardBody></Card>
    </div>
  )
}
