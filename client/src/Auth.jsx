import { useState } from 'react';
import { api } from './api.js';

export default function Auth({ onLogin }) {
  const [isNew, setNew] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.target));
    try { onLogin(await api(`/auth/${isNew ? 'register' : 'login'}`, 'POST', form)); }
    catch (err) { setError(err.message); }
  }

  return (
    <main className="auth">
      <section className="hero">
        <h1>Every application, in one place.</h1>
        <p>See what you sent, who replied and what comes next.</p>
      </section>
      <form onSubmit={submit}>
        <h2>{isNew ? 'Create your account' : 'Log in'}</h2>
        {isNew && <input name="name" placeholder="Name" required />}
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" minLength="6" required />
        {error && <p className="error">{error}</p>}
        <button>{isNew ? 'Create account' : 'Log in'}</button>
        <button type="button" className="link" onClick={() => { setNew(!isNew); setError(''); }}>
          {isNew ? 'I already have an account' : 'Create a new account'}
        </button>
      </form>
    </main>
  );
}