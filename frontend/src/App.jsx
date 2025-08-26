import { useEffect, useState } from 'react';
import { useAuth } from './context/AuthContext.jsx';
import axios from 'axios';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App() {
  const { logout, token } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ status: '', sortBy: 'createdAt' });

  const fetchTasks = async () => {
    const { data } = await axios.get(`${API}/api/tasks`, {
      params: filters,
      headers: { Authorization: `Bearer ${token}` }
    });
    setTasks(data);
  };

  useEffect(() => { fetchTasks(); }, [filters]);

  return (
    <div className="min-h-screen">
      <nav className="bg-white border-b shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-semibold">MERN Tasks</h1>
          <button onClick={logout} className="px-3 py-1.5 rounded-lg bg-gray-900 text-white">Logout</button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto p-4 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end gap-3">
          <TaskForm onCreated={fetchTasks} />
          <div className="flex gap-2 ml-auto">
            <select className="border rounded-lg px-2 py-2" value={filters.status} onChange={e => setFilters(f => ({...f, status: e.target.value}))}>
              <option value="">All Status</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
            <select className="border rounded-lg px-2 py-2" value={filters.sortBy} onChange={e => setFilters(f => ({...f, sortBy: e.target.value}))}>
              <option value="createdAt">Sort: Created</option>
              <option value="dueDate">Sort: Due Date</option>
            </select>
          </div>
        </div>

        <TaskList tasks={tasks} onChanged={fetchTasks} />
      </main>
    </div>
  );
}
