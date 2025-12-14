 import { useState } from "react";

export default function TaskModal({ task, onClose, onSave, onDelete }) {
  const [form, setForm] = useState(
    task || {
      title: "",
      description: "",
      priority: "Low",
      status: "To-Do",
      dueDate: "",
    }
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-linear-to-br from-white via-gray-50 to-blue-50 p-8 w-full max-w-md rounded-3xl shadow-2xl border border-gray-200">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          {task ? "✏️ Edit Task" : "✨ New Task"}
        </h2>

        <div className="space-y-4">
          <input
            className="w-full border-2 border-gray-300 p-3 rounded-xl focus:border-purple-500 focus:outline-none transition-colors bg-white shadow-sm"
            placeholder="Task Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <textarea
            className="w-full border-2 border-gray-300 p-3 rounded-xl focus:border-purple-500 focus:outline-none transition-colors resize-none bg-white shadow-sm"
            placeholder="Task Description"
            rows="3"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <select
            className="w-full border-2 border-gray-300 p-3 rounded-xl focus:border-purple-500 focus:outline-none transition-colors bg-white shadow-sm"
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          >
            <option value="Low">🟢 Low Priority</option>
            <option value="Medium">🟡 Medium Priority</option>
            <option value="High">🔴 High Priority</option>
          </select>

          <select
            className="w-full border-2 border-gray-300 p-3 rounded-xl focus:border-purple-500 focus:outline-none transition-colors bg-white shadow-sm"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="To-Do">📋 To-Do</option>
            <option value="In-Progress">⚡ In-Progress</option>
            <option value="Completed">✅ Completed</option>
          </select>

          <input
            type="date"
            className="w-full border-2 border-gray-300 p-3 rounded-xl focus:border-purple-500 focus:outline-none transition-colors bg-white shadow-sm"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          />
        </div>

        <div className="flex justify-between items-center mt-8">
          {task && (
            <button
              onClick={() => onDelete(task.id)}
              className="text-red-500 hover:text-red-700 font-medium transition-colors"
            >
              🗑️ Delete
            </button>
          )}
          <div className="space-x-3">
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-xl border-2 border-gray-300 hover:bg-gray-100 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={() => onSave({ ...task, ...form })}
              className="bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-2 rounded-xl font-semibold shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              💾 Save Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
