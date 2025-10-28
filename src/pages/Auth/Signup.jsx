import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addUser, saveSession } from '../../utils/storageApi'
import Toast from '../../components/Toast'

export default function Signup(){
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState('')
  const [toast, setToast] = useState(null)
  const nav = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    setError('')
    if (!name || !email || !password) {
      setError('All fields are required.')
      return
    }
    try {
      addUser({ name, email, password })
      saveSession({ name, email })
      setToast({ message: 'Account created', type: 'success' })
      setTimeout(()=> nav('/dashboard'), 800)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="auth-page card">
      <h2>Create account</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>Name
          <input value={name} onChange={e=>setName(e.target.value)} required />
        </label>
        <label>Email
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required />
        </label>
        <label>Password
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required />
        </label>
        {error && <div className="field-error" role="alert">{error}</div>}
        <button className="btn" type="submit">Sign up</button>
      </form>
      {toast && <Toast {...toast} onClose={()=>setToast(null)} />}
    </div>
  )
}