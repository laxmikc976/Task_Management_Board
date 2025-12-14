 import dayjs from "dayjs";

const priorityStyles = {
  High: "border-red-500 bg-gradient-to-r from-red-50 to-pink-50 shadow-red-200",
  Medium: "border-yellow-500 bg-gradient-to-r from-yellow-50 to-orange-50 shadow-yellow-200",
  Low: "border-green-500 bg-gradient-to-r from-green-50 to-emerald-50 shadow-green-200",
};

const priorityColors = {
  High: "text-red-700 bg-red-100",
  Medium: "text-yellow-700 bg-yellow-100",
  Low: "text-green-700 bg-green-100",
};

export default function TaskCard({ task, provided, onClick }) {
  return (
    <div
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
      onClick={onClick}
      className={`border-l-4 p-4 mb-4 rounded-xl cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] ${priorityStyles[task.priority]} backdrop-blur-sm`}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-gray-800 text-lg leading-tight">
          {task.title}
        </h3>
        <span className={`text-xs font-bold px-3 py-1 rounded-full shadow-sm ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="text-sm text-gray-600 mb-3 leading-relaxed">
          {task.description}
        </p>
      )}

      <div className="flex items-center text-xs text-gray-500">
        <span className="mr-2">📅</span>
        <span className="font-medium">
          Due: {dayjs(task.dueDate).format("MMM DD, YYYY")}
        </span>
      </div>
    </div>
  );
}
