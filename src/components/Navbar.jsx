 export default function Navbar({ onAdd }) {
  return (
    <div className="flex justify-between items-center p-6 bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-2xl">
      <h1 className="text-3xl font-bold tracking-wide">✨ Task Management Board</h1>
      <button
        onClick={onAdd}
        className="bg-linear-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg transform hover:scale-105 transition-all duration-200"
      >
        ➕ Add Task
      </button>
    </div>
  );
}
