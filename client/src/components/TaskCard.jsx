import React, { useState } from "react";
import API from "../services/api.js";

export default function TaskCard({ task, isIntern=false, onUpdate }) {
  const [content, setContent] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post(`/tasks/${task._id}/submit`, { content });
      setMsg("Submitted successfully");
      setContent("");
      onUpdate && onUpdate();
    } catch (err) {
      setMsg(err.response?.data?.msg || "Submission failed");
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-semibold">{task.title}</h4>
          <p className="text-sm text-gray-600">{task.description}</p>
          <p className="text-xs text-gray-500">Deadline: {task.deadline ? new Date(task.deadline).toLocaleDateString() : '—'}</p>
        </div>
        <div className="text-sm">Status: <strong>{task.status}</strong></div>
      </div>

      {isIntern ? (
        <form onSubmit={submit} className="mt-3">
          <textarea value={content} onChange={e => setContent(e.target.value)} className="w-full p-2 border rounded mb-2" placeholder="Write summary or paste link to your work" />
          <button className="px-3 py-1 bg-blue-600 text-white rounded">Submit Work</button>
          {msg && <div className="mt-2 text-sm text-green-600">{msg}</div>}
        </form>
      ) : (
        <div className="mt-2">
          <h5 className="font-medium">Submissions</h5>
          {(task.submissions || []).length === 0 && <div className="text-sm text-gray-500">No submissions yet</div>}
          {(task.submissions || []).map((s, idx) => (
            <div key={idx} className="border p-2 mt-2 rounded">
              <div className="text-sm">By: {s.intern?.name || s.intern}</div>
              <div className="text-xs text-gray-700">{s.content}</div>
              <div className="text-xs text-gray-500">{new Date(s.submittedAt).toLocaleString()}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
