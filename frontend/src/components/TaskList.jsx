import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function TaskList({ tasks: initial, onChanged }) {
  const { token } = useAuth();
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title:'', description:'', status:'Pending', dueDate:'' });

  const startEdit = (t) => {
    setEditingId(t._id);
    setEditForm({
      title: t.title,
      description: t.description || '',
      status: t.status,
      dueDate: t.dueDate ? t.dueDate.slice(0,10) : ''
    });
  };

  const save = async (id) => {
    const payload = { ...editForm };
    if (!payload.dueDate) delete payload.dueDate;
    await axios.put(`${API}/api/tasks/${id}`, payload, { headers: { Authorization: `Bearer ${token}` } });
    setEditingId(null);
    onChanged?.();
  };

  const remove = async (id) => {
    await axios.delete(`${API}/api/tasks/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    onChanged?.();
  };

  return (
    <div className="bg-white rounded-2xl shadow">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="p-3">Title</th>
            <th className="p-3">Description</th>
            <th className="p-3">Status</th>
            <th className="p-3">Due</th>
            <th className="p-3">Created</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {initial.map(t => (
            <tr key={t._id} className="border-b hover:bg-gray-50">
              <td className="p-3">
                {editingId===t._id ? (
                  <input className="border rounded-lg p-1" value={editForm.title} onChange={e=>setEditForm({...editForm, title:e.target.value})} />
                ) : t.title}
              </td>
              <td className="p-3">
                {editingId===t._id ? (
                  <input className="border rounded-lg p-1 w-full" value={editForm.description} onChange={e=>setEditForm({...editForm, description:e.target.value})} />
                ) : (t.description || '-')}
              </td>
              <td className="p-3">
                {editingId===t._id ? (
                  <select className="border rounded-lg p-1" value={editForm.status} onChange={e=>setEditForm({...editForm, status:e.target.value})}>
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                ) : t.status}
              </td>
              <td className="p-3">{t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '-'}</td>
              <td className="p-3">{new Date(t.createdAt).toLocaleString()}</td>
              <td className="p-3 space-x-2">
                {editingId===t._id ? (
                  <>
                    <button className="px-2 py-1 rounded bg-green-600 text-white" onClick={()=>save(t._id)}>Save</button>
                    <button className="px-2 py-1 rounded bg-gray-300" onClick={()=>setEditingId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="px-2 py-1 rounded bg-blue-600 text-white" onClick={()=>startEdit(t)}>Edit</button>
                    <button className="px-2 py-1 rounded bg-red-600 text-white" onClick={()=>remove(t._id)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
          {initial.length===0 && (
            <tr><td className="p-4 text-center text-gray-500" colSpan="6">No tasks yet</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
