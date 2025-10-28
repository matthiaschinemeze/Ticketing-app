import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { loginUser, saveSession } from '../../utils/storageApi'
import Toast from '../../components/Toast'

export default function Login(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState('')
  const [toast, setToast] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  function handleSubmit(e){
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please fill in email and password.')
      return
    }
    try {
      const user = loginUser({ email, password })
      saveSession(user)
      setToast({ message: 'Login successful', type: 'success' })
      const redirectTo = location.state?.from?.pathname || '/dashboard'
      setTimeout(()=> navigate(redirectTo), 800)
    } catch (err) {
      setError(err.message || 'Failed to login')
    }
  }

  return (
    <div className="auth-page card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>Email
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required />
        </label>
        <label>Password
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required />
        </label>
        {error && <div className="field-error" role="alert">{error}</div>}
        <button className="btn" type="submit">Login</button>
      </form>

      <p>Don't have an account? <Link to="/auth/signup">Sign up</Link></p>
      {toast && <Toast {...toast} onClose={()=>setToast(null)} />}
    </div>
  )
}