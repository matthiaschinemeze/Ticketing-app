import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getSession, clearSession, isAuthenticated } from '../utils/storageApi'

export default function Header(){
  const nav = useNavigate()
  const auth = isAuthenticated()

  function handleLogout(){
    clearSession()
    nav('/auth/login')
  }

  return (
    <header className="site-header">
      <div className="site-inner">
        <Link to="/" className="brand">TickBridge</Link>
        <nav className="main-nav" aria-label="Primary">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/tickets">Tickets</Link>
          {!auth ? (
            <>
              <Link to="/auth/login">Login</Link>
              <Link to="/auth/signup" className="cta">Get Started</Link>
            </>
          ) : (
            <button onClick={handleLogout} className="btn-link">Logout</button>
          )}
        </nav>
      </div>
    </header>
  )
}