import { useEffect, useState } from 'react';
import { api } from './api.js';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function Board({ name, onLogout }) {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  const run = async (task) => {
    try { setError(''); await task(); setItems(await api('/applications')); return true; }
    catch (err) { setError(err.message); return false; }
  };
  useEffect(() => { run(async () => {}); }, []);

  async function add(e) {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));
    if (await run(() => api('/applications', 'POST', data))) form.reset();
  }

  const shown = items.filter((i) => `${i.company} ${i.role}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page">
      <header>
        <h1>Hi {name}, you have {items.length} applications</h1>
        <button className="link" onClick={onLogout}>Log out</button>
      </header>
      <form className="add" onSubmit={add}>
        <input name="company" placeholder="Company" required />
        <input name="role" placeholder="Role" required />
        <input name="notes" placeholder="Notes (optional)" />
        <button>Add application</button>
      </form>
      <input className="search" placeholder="Search company or role" value={search} onChange={(e) => setSearch(e.target.value)} />
      {error && <p className="error">{error}</p>}
      <div className="board">
        {STATUSES.map((status) => {
          const list = shown.filter((i) => i.status === status);
          return (
            <section key={status} className={`column ${status}`}>
              <h2>{status} <span>{list.length}</span></h2>
              {list.length === 0 && <p className="empty">Nothing here yet</p>}
              {list.map((i) => (
                <article key={i.id}>
                  <h3>{i.company}</h3>
                  <p>{i.role}</p>
                  <small>{i.appliedDate}{i.notes && `, ${i.notes}`}</small>
                  <div>
                    <select value={i.status} aria-label="Status"
                      onChange={(e) => run(() => api(`/applications/${i.id}`, 'PUT', { status: e.target.value }))}>
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    <button className="link" onClick={() => confirm(`Delete ${i.company}?`) && run(() => api(`/applications/${i.id}`, 'DELETE'))}>Delete</button>
                  </div>
                </article>
              ))}
            </section>
          );
        })}
      </div>
    </div>
  );
}