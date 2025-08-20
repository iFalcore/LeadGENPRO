import React, { useEffect, useRef, useState } from 'react'
import { Card, CardBody, Input, Typography } from '@material-tailwind/react'
import { get } from '@/services/api.js'
export default function CompaniesSearchPage() {
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState([])
  const abortRef = useRef(null)
  const search = async (query) => {
    if (!query) { setResults([]); return }
    abortRef.current?.abort(); abortRef.current = new AbortController(); setLoading(true)
    try {
      const data = await get('/companies/search', { q: query, limit: 20, page: 1 })
      const list = data?.results || data || []
      setResults(list)
      const entry = { q: query, at: Date.now(), count: list.length }
      const prev = JSON.parse(localStorage.getItem('lgp.activity') || '[]')
      localStorage.setItem('lgp.activity', JSON.stringify([entry, ...prev].slice(0,50)))
    } catch (e) { console.error(e) } finally { setLoading(false) }
  }
  useEffect(() => { const t = setTimeout(() => search(q), 450); return () => clearTimeout(t) }, [q])
  return (
    <div className="space-y-4">
      <Card><CardBody><Typography className="mb-2">Search companies</Typography>
        <Input label="e.g., fintech OR healthtech in London" value={q} onChange={(e)=>setQ(e.target.value)} crossOrigin="" />
      </CardBody></Card>
      {loading && <Typography className="text-blue-gray-500">Searching...</Typography>}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map((c, i) => (
          <Card key={i}><CardBody>
            <Typography variant="h6">{c.name || c.company || 'Company'}</Typography>
            <Typography variant="small" className="text-blue-gray-500">{c.location || c.city || ''}</Typography>
            {c.website && <a className="text-sm underline text-indigo-600" href={c.website} target="_blank" rel="noreferrer">{c.website}</a>}
          </CardBody></Card>
        ))}
        {!loading && results.length === 0 && q && (<Typography className="text-blue-gray-500">No results.</Typography>)}
      </div>
    </div>
  )
}
