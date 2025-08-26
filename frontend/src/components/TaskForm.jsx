import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function TaskForm({ onCreated }) {
  const { token } = useAuth();
  const [form, setForm] = useState({ title: '', description: '', status: 'Pending', dueDate: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = { ...form };
      if (!payload.dueDate) delete payload.dueDate;
      const { data } = await axios.post(`${API}/api/tasks`, payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setForm({ title: '', description: '', status: 'Pending', dueDate: '' });
      onCreated?.(data);
    } catch (e) {
      const msg = e.response?.data?.errors?.[0]?.msg || e.response?.data?.message || 'Failed to create';
      setError(msg);
    }
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded-2xl shadow space-y-2 w-full md:max-w-lg">
      <h3 className="font-semibold">Create Task</h3>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <input className="w-full border rounded-lg p-2" placeholder="Title *" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required />
      <textarea className="w-full border rounded-lg p-2" placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
      <div className="flex gap-2">
        <select className="border rounded-lg p-2" value={form.status} onChange={e=>setForm({...form, status:e.target.value})}>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <input className="border rounded-lg p-2" type="date" value={form.dueDate} onChange={e=>setForm({...form, dueDate:e.target.value})} />
      </div>
      <button className="bg-gray-900 text-white rounded-lg px-3 py-2">Add</button>
    </form>
  );
}
