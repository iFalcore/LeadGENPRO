import React, { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { Card, CardBody, Input, Button, Typography } from '@material-tailwind/react'
import { useAuth } from '@/context/AuthContext.jsx'
export default function SignIn() {
  const { login, error } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [pending, setPending] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'
  const submit = async (e) => { e.preventDefault(); setPending(true); const ok = await login(email, password); setPending(false); if (ok) navigate(from, { replace: true }) }
  return (
    <div className="min-h-screen grid place-items-center p-4">
      <Card className="w-full max-w-md"><CardBody className="space-y-4">
        <Typography variant="h4">Sign in</Typography>
        {error && <Typography variant="small" className="text-red-600">{error}</Typography>}
        <form onSubmit={submit} className="space-y-4">
          <Input label="Email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} crossOrigin="" />
          <Input label="Password" type="password" required value={password} onChange={e=>setPassword(e.target.value)} crossOrigin="" />
          <Button type="submit" fullWidth disabled={pending}>{pending ? 'Signing in...' : 'Sign in'}</Button>
        </form>
        <Typography variant="small" className="text-blue-gray-600">No account? <Link to="/auth/sign-up" className="underline">Create one</Link></Typography>
      </CardBody></Card>
    </div>
  )
}
