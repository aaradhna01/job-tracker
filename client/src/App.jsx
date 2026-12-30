import { useState } from 'react';
import Auth from './Auth.jsx';
import Board from './Board.jsx';

export default function App() {
  const [name, setName] = useState(localStorage.getItem('name'));
  const login = (s) => {
    localStorage.setItem('token', s.token);
    localStorage.setItem('name', s.name);
    setName(s.name);
  };
  const logout = () => { localStorage.clear(); setName(null); };
  return name ? <Board name={name} onLogout={logout} /> : <Auth onLogin={login} />;
}