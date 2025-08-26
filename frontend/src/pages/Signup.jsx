import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Signup() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const { data } = await axios.post(`${API}/api/auth/signup`, form);
      login(data.token, data.user);
      nav('/');
    } catch (e) {
      const msg = e.response?.data?.message || e.response?.data?.errors?.[0]?.msg || 'Signup failed';
      setErr(msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={submit} className="bg-white w-full max-w-sm p-6 rounded-2xl shadow space-y-4">
        <h2 className="text-xl font-semibold">Create Account</h2>
        {err && <p className="text-sm text-red-600">{err}</p>}
        <input className="w-full border rounded-lg p-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
        <input className="w-full border rounded-lg p-2" placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
        <input className="w-full border rounded-lg p-2" placeholder="Password (min 6 chars)" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
        <button className="w-full bg-gray-900 text-white rounded-lg p-2">Sign Up</button>
        <p className="text-sm">Have an account? <Link to="/login" className="underline">Log in</Link></p>
      </form>
    </div>
  );
}
