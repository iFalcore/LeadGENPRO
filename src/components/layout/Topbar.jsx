import React from 'react'
import { Navbar, Button, Switch, Typography } from '@material-tailwind/react'
import { useAuth } from '@/context/AuthContext.jsx'
import useDarkMode from '@/hooks/useDarkMode.js'
export default function Topbar() {
  const { user, logout } = useAuth()
  const [dark, setDark] = useDarkMode()
  return (
    <Navbar className="mx-0 rounded-none px-4 py-2 lg:px-8 lg:py-4 bg-white/80 dark:bg-blue-gray-800/80 backdrop-blur border-0">
      <div className="flex items-center justify-between text-blue-gray-900 dark:text-blue-gray-100">
        <Typography variant="h6">Welcome{user?.email ? `, ${user.email}` : ''}</Typography>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Typography variant="small">Dark</Typography>
            <Switch checked={dark} onChange={() => setDark(!dark)} />
          </div>
          <Button variant="text" onClick={() => window.open('https://example.com', '_blank')}>Docs</Button>
          <Button color="gray" onClick={logout}>Logout</Button>
        </div>
      </div>
    </Navbar>
  )
}
