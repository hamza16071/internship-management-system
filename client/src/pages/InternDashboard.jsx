import React, { useContext, useEffect, useState } from "react";
import API from "../services/api.js";
import { AuthContext } from "../context/AuthContext.jsx";
import TaskCard from "../components/TaskCard.jsx";

export default function InternDashboard() {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  useEffect(() => { fetchTasks(); }, []);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      const assigned = res.data.filter(t => t.assignedTo && (t.assignedTo._id === user.id || t.assignedTo._id === user.id.toString()));
      setTasks(assigned);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Intern Dashboard</h1>
        <div>
          <span className="mr-4">{user?.name}</span>
          <button className="px-3 py-1 border rounded" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="grid gap-4">
        {tasks.length === 0 && <div>No tasks assigned yet.</div>}
        {tasks.map(t => <TaskCard key={t._id} task={t} isIntern={true} onUpdate={fetchTasks} />)}
      </div>
    </div>
  );
}
