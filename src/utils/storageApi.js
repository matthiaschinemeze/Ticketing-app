// src/utils/storageApi.js
import { v4 as uuidv4 } from 'uuid';

const SESSION_KEY = 'ticketapp_session';
const TICKETS_KEY = 'ticketapp_tickets';
const USERS_KEY = 'ticketapp_users';

// simple toast-friendly errors
export function saveSession(user) {
  // const token = ${user.email}:${Date.now()};
  const token = user.email;
  localStorage.setItem(SESSION_KEY, JSON.stringify({ token, user }));
  return token;
}
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch (e) {
    return null;
  }
}
export function isAuthenticated() {
  return !!getSession();
}

// USERS: simple signup / login simulation
export function getUsers() {
  const raw = localStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}
export function addUser({ name, email, password }) {
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    throw new Error('User already exists');
  }
  users.push({ name, email, password });
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return true;
}
export function loginUser({ email, password }) {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) throw new Error('Invalid credentials');
  return user;
}

// TICKETS CRUD
export function getTickets() {
  const raw = localStorage.getItem(TICKETS_KEY);
  return raw ? JSON.parse(raw) : [];
}
export function saveTickets(tickets) {
  localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
}
export function createTicket({ title, description = '', priority = 'low', status }) {
  if(!title) throw new Error('Title required');
  if(!['open','in_progress','closed'].includes(status)) throw new Error('Invalid status');
  const tickets = getTickets();
  const ticket = { id: uuidv4(), title, description, priority, status, createdAt: new Date().toISOString() };
  tickets.unshift(ticket);
  saveTickets(tickets);
  return ticket;
}
export function updateTicket(id, updates) {
  const tickets = getTickets();
  const idx = tickets.findIndex(t => t.id === id);
  if (idx === -1) throw new Error('Ticket not found');
  tickets[idx] = { ...tickets[idx], ...updates, updatedAt: new Date().toISOString() };
  saveTickets(tickets);
  return tickets[idx];
}
export function deleteTicket(id) {
  let tickets = getTickets();
  tickets = tickets.filter(t => t.id !== id);
  saveTickets(tickets);
}