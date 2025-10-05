import React, { useContext, useEffect, useState } from "react";
import API from "../services/api.js";
import { AuthContext } from "../context/AuthContext.jsx";
import TaskCard from "../components/TaskCard.jsx";

export default function AdminDashboard() {
  const { user, logout } = useContext(AuthContext);
  const [interns, setInterns] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", assignedTo: "", deadline: "" });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const r1 = await API.get("/interns");
      setInterns(r1.data);
      const r2 = await API.get("/tasks");
      setTasks(r2.data);
    } catch (err) {
      console.error(err);
    }
  };

  const createTask = async (e) => {
    e.preventDefault();
    try {
      const assigned = form.assignedTo ? form.assignedTo : undefined;
      await API.post("/tasks", { ...form, assignedTo: assigned });
      setForm({ title: "", description: "", assignedTo: "", deadline: "" });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <div>
          <span className="mr-4">{user?.name}</span>
          <button className="px-3 py-1 border rounded" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Create Task</h3>
          <form onSubmit={createTask}>
            <input className="w-full p-2 mb-2 border rounded" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <textarea className="w-full p-2 mb-2 border rounded" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <select className="w-full p-2 mb-2 border rounded" value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}>
              <option value="">Assign to (optional)</option>
              {interns.map(i => <option key={i._id} value={i._id}>{i.name} ({i.email})</option>)}
            </select>
            <input type="date" className="w-full p-2 mb-3 border rounded" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
            <button className="px-4 py-2 bg-green-600 text-white rounded">Create Task</button>
          </form>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Interns</h3>
          <ul>
            {interns.map(i => (<li key={i._id} className="py-2 border-b">{i.name} — {i.email}</li>))}
          </ul>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="font-semibold mb-2">All Tasks</h3>
        <div className="grid gap-4">
          {tasks.map(t => <TaskCard key={t._id} task={t} />)}
        </div>
      </div>
    </div>
  );
}
