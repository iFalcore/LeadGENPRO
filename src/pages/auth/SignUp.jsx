import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Card, CardBody, Input, Button, Typography } from '@material-tailwind/react'
import { useAuth } from '@/context/AuthContext.jsx'
export default function SignUp() {
  const { register, error } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [pending, setPending] = useState(false)
  const navigate = useNavigate()
  const submit = async (e) => { e.preventDefault(); setPending(true); const ok = await register(email, password); setPending(false); if (ok) navigate('/dashboard') }
  return (
    <div className="min-h-screen grid place-items-center p-4">
      <Card className="w-full max-w-md"><CardBody className="space-y-4">
        <Typography variant="h4">Create account</Typography>
        {error && <Typography variant="small" className="text-red-600">{error}</Typography>}
        <form onSubmit={submit} className="space-y-4">
          <Input label="Email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} crossOrigin="" />
          <Input label="Password" type="password" minLength={6} required value={password} onChange={e=>setPassword(e.target.value)} crossOrigin="" />
          <Button type="submit" fullWidth disabled={pending}>{pending ? 'Creating...' : 'Create account'}</Button>
        </form>
        <Typography variant="small" className="text-blue-gray-600">Already have an account? <Link to="/auth/sign-in" className="underline">Sign in</Link></Typography>
      </CardBody></Card>
    </div>
  )
}
