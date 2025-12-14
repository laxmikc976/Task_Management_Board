 import { Droppable, Draggable } from "react-beautiful-dnd";
import TaskCard from "./TaskCard";

const columnStyles = {
  "To-Do": "bg-linear-to-br from-blue-100 via-blue-200 to-blue-300 border-blue-400",
  "In-Progress": "bg-linear-to-br from-yellow-100 via-yellow-200 to-orange-200 border-yellow-400",
  "Completed": "bg-linear-to-br from-green-100 via-green-200 to-emerald-200 border-green-400",
};

export default function TaskBoard({ title, tasks, onEdit }) {
  return (
    <Droppable droppableId={title}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          className={`rounded-2xl shadow-2xl p-6 min-h-125 border-2 ${columnStyles[title]} backdrop-blur-sm bg-opacity-90`}
        >
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 drop-shadow-lg">
            {title}
          </h2>

          {tasks.map((task, index) => (
            <Draggable
              key={task.id}
              draggableId={String(task.id)}
              index={index}
            >
              {(provided) => (
                <TaskCard
                  task={task}
                  provided={provided}
                  onClick={() => onEdit(task)}
                />
              )}
            </Draggable>
          ))}

          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
}
