import React, { useEffect, useState } from 'react'

const validStatuses = ['open','in_progress','closed']

export default function TicketForm({ initial = null, onSubmit, onCancel, submitLabel = 'Save' }) {
  const [title, setTitle] = useState(initial?.title || '')
  const [desc, setDesc] = useState(initial?.description || '')
  const [priority, setPriority] = useState(initial?.priority || 'low')
  const [status, setStatus] = useState(initial?.status || 'open')
  const [errors, setErrors] = useState({})

  useEffect(()=> {
    if (initial) {
      setTitle(initial.title || '')
      setDesc(initial.description || '')
      setPriority(initial.priority || 'low')
      setStatus(initial.status || 'open')
    }
  }, [initial])

  function validate(){
    const e = {}
    if (!title.trim()) e.title = 'Title is required'
    if (!validStatuses.includes(status)) e.status = 'Status must be open, in_progress, or closed'
    if (desc && desc.length > 800) e.description = 'Description too long (max 800 chars)'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function submit(e){
    e.preventDefault()
    if (!validate()) return
    onSubmit({ title: title.trim(), description: desc.trim(), priority, status })
    // if creating, clear form
    if (!initial) {
      setTitle('')
      setDesc('')
      setPriority('low')
      setStatus('open')
    }
  }

  return (
    <form className="ticket-form" onSubmit={submit} noValidate>
      <label>Title
        <input value={title} onChange={e=>setTitle(e.target.value)} aria-invalid={errors.title ? 'true' : 'false'} />
        {errors.title && <div className="field-error">{errors.title}</div>}
      </label>
      <label>Description
        <textarea value={desc} onChange={e=>setDesc(e.target.value)} rows="4" />
        {errors.description && <div className="field-error">{errors.description}</div>}
      </label>
      <label>Priority
        <select value={priority} onChange={e=>setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="normal">Normal</option>
          <option value="high">High</option>
        </select>
      </label>
      <label>Status
        <select value={status} onChange={e=>setStatus(e.target.value)} aria-invalid={errors.status ? 'true' : 'false'}>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
        {errors.status && <div className="field-error">{errors.status}</div>}
      </label>

      <div className="form-actions">
        <button className="btn" type="submit">{submitLabel}</button>
        {onCancel && <button type="button" onClick={onCancel} className="btn-ghost">Cancel</button>}
      </div>
    </form>
  )
}