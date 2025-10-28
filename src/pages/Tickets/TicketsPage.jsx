import React, { useEffect, useState } from 'react'
import { getTickets, createTicket, updateTicket, deleteTicket } from '../../utils/storageApi'
import TicketCard from './TicketCard'
import TicketForm from './TicketForm'
import Toast from '../../components/Toast'

export default function TicketsPage(){
  const [tickets, setTickets] = useState([])
  const [editing, setEditing] = useState(null)
  const [toast, setToast] = useState(null)

  function load() {
    try {
      setTickets(getTickets())
    } catch (err) {
      setToast({ message: 'Failed to load tickets. Please retry.', type: 'error' })
    }
  }

  useEffect(()=> load(), [])

  function handleCreate(data) {
    try {
      const t = createTicket(data)
      setTickets(prev => [t, ...prev])
      setToast({ message: 'Ticket created', type: 'success' })
    } catch (err) {
      setToast({ message: err.message || 'Failed to create ticket', type: 'error' })
    }
  }

  function handleUpdate(id, updates){
    try {
      const updated = updateTicket(id, updates)
      setTickets(prev => prev.map(t => t.id === id ? updated : t))
      setEditing(null)
      setToast({ message: 'Ticket updated', type: 'success' })
    } catch (err) {
      setToast({ message: err.message, type: 'error' })
    }
  }

  function handleDelete(id) {
    if (!confirm('Delete ticket? This cannot be undone.')) return;
    try {
      deleteTicket(id)
      setTickets(prev => prev.filter(t => t.id !== id))
      setToast({ message: 'Ticket deleted', type: 'success' })
    } catch (err) {
      setToast({ message: 'Failed to delete ticket', type: 'error' })
    }
  }

  return (
    <div className="tickets-page">
      <h1>Tickets</h1>
      <div className="two-col">
        <div className="left-col">
          <TicketForm onSubmit={handleCreate} submitLabel="Create Ticket" />
        </div>
        <div className="right-col">
          <div className="ticket-list">
            {tickets.length === 0 && <div className="card">No tickets yet.</div>}
            {tickets.map(t => (
              <TicketCard
                key={t.id}
                ticket={t}
                onEdit={() => setEditing(t)}
                onDelete={() => handleDelete(t.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {editing && (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="modal-content card">
            <h2>Edit ticket</h2>
            <TicketForm
              initial={editing}
              onSubmit={(data)=> handleUpdate(editing.id, data)}
              onCancel={()=>setEditing(null)}
              submitLabel="Save changes"
            />
          </div>
        </div>
      )}

      {toast && <Toast {...toast} onClose={()=>setToast(null)} />}
    </div>
  )
}