import React, { useEffect, useState } from 'react'
import { Card, CardBody, Typography } from '@material-tailwind/react'
import { get } from '@/services/api.js'
export default function Home() {
  const [status, setStatus] = useState('Checking API...')
  useEffect(() => { (async () => { try { const r = await get('/status'); setStatus(r?.status || 'OK') } catch { setStatus('API unreachable') } })() }, [])
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <Card><CardBody><Typography variant="small" className="text-blue-gray-500">API</Typography><Typography variant="h4">{status}</Typography></CardBody></Card>
      <Card className="md:col-span-2"><CardBody>
        <Typography variant="h6" className="mb-2">Getting Started</Typography>
        <ol className="list-decimal pl-5 space-y-2 text-blue-gray-700 dark:text-blue-gray-200">
          <li>Set <code>VITE_API_URL</code> in <code>.env.local</code>.</li>
          <li>Register or sign in.</li>
          <li>Search companies and save activity.</li>
        </ol>
      </CardBody></Card>
    </div>
  )
}
