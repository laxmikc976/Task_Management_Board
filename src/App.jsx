 import { useEffect, useState } from "react";
import { DragDropContext } from "react-beautiful-dnd";
import Navbar from "./components/Navbar";
import TaskBoard from "./components/TaskBoard";
import TaskModal from "./components/TaskModal";
import tasksData from "./data/tasks.json";
import { loadTasks, saveTasks } from "./utils/storage";

const columns = ["To-Do", "In-Progress", "Completed"];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState(null);

  useEffect(() => {
    setTasks(loadTasks() || tasksData);
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const onDragEnd = (result) => {
    if (!result.destination) return;

    setTasks(
      tasks.map((t) =>
        t.id == result.draggableId
          ? { ...t, status: result.destination.droppableId }
          : t
      )
    );
  };

  const saveTask = (task) => {
    if (task.id) {
      setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
    } else {
      setTasks([
        ...tasks,
        { ...task, id: Date.now(), createdAt: new Date() },
      ]);
    }
    setShowModal(false);
    setEditTask(null);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-400 via-pink-500 to-red-500">
      <Navbar onAdd={() => setShowModal(true)} />

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid md:grid-cols-3 gap-6 p-6">
          {columns.map((col) => (
            <TaskBoard
              key={col}
              title={col}
              tasks={tasks.filter((t) => t.status === col)}
              onEdit={(task) => {
                setEditTask(task);
                setShowModal(true);
              }}
            />
          ))}
        </div>
      </DragDropContext>

      {showModal && (
        <TaskModal
          task={editTask}
          onClose={() => {
            setShowModal(false);
            setEditTask(null);
          }}
          onSave={saveTask}
          onDelete={deleteTask}
        />
      )}
    </div>
  );
}
