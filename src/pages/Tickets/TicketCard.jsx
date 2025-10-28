import React from 'react'

const statusStyles = {
  open: 'tag green',
  in_progress: 'tag amber',
  closed: 'tag gray'
}

export default function TicketCard({ ticket, onEdit, onDelete }){
  return (
    <article className="ticket-card card" >
      <div className="ticket-top">
        <h3 id={ticket.id}>{ticket.title}</h3>
        <div className={statusStyles[ticket.status]}>{ticket.status.replace('_', ' ')}</div>
      </div>
      {ticket.description && <p>{ticket.description}</p>}
      <div className="ticket-meta">
        <small>Priority: {ticket.priority}</small>
        <div className="actions">
          <button onClick={onEdit} className="btn-sm">Edit</button>
          <button onClick={onDelete} className="btn-sm btn-danger">Delete</button>
        </div>
      </div>
    </article>
  )
}