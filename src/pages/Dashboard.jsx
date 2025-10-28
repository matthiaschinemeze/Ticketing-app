import React, { useEffect, useState } from 'react'
import { getTickets } from '../utils/storageApi'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  const [tickets, setTickets] = useState([])

  useEffect(()=> {
    try {
      setTickets(getTickets())
    } catch (err) {
      console.error(err)
    }
  }, [])

  const total = tickets.length
  const open = tickets.filter(t => t.status === 'open').length
  const inProg = tickets.filter(t => t.status === 'in_progress').length
  const closed = tickets.filter(t => t.status === 'closed').length

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <div className="stat card">
          <h3>Total tickets</h3>
          <p className="stat-num">{total}</p>
        </div>
        <div className="stat card">
          <h3>Open</h3>
          <p className="stat-num green">{open}</p>
        </div>
        <div className="stat card">
          <h3>In Progress</h3>
          <p className="stat-num amber">{inProg}</p>
        </div>
        <div className="stat card">
          <h3>Resolved</h3>
          <p className="stat-num gray">{closed}</p>
        </div>
      </div>

      <div className="card">
        <h2>Quick actions</h2>
        <p><Link to="/tickets" className="btn">Manage Tickets</Link></p>
      </div>
    </div>
  )
}