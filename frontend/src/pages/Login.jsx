import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const { data } = await axios.post(`${API}/api/auth/login`, form);
      login(data.token, data.user);
      nav('/');
    } catch (e) {
      setErr(e.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={submit} className="bg-white w-full max-w-sm p-6 rounded-2xl shadow space-y-4">
        <h2 className="text-xl font-semibold">Sign In</h2>
        {err && <p className="text-sm text-red-600">{err}</p>}
        <input className="w-full border rounded-lg p-2" placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
        <input className="w-full border rounded-lg p-2" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
        <button className="w-full bg-gray-900 text-white rounded-lg p-2">Login</button>
        <p className="text-sm">No account? <Link to="/signup" className="underline">Sign up</Link></p>
      </form>
    </div>
  );
}
