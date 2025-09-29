import { ChevronRight, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import TasksListButtons from "./TasksListButtons";

function Tasks({ tasks, onTaskClick, onDeleteTaskClick }) {
  const navigate = useNavigate();

  function onSeeDetailsClick(task) {
    navigate(`/task?title=${task.title}&description=${task.description}`);
  }

  return (
    <ul className="space-y-4 p-6 border-2 border-pink-600 rounded-md shadow">
      {tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          <button
            onClick={() => onTaskClick(task.id)}
            className={`bg-pink-500 text-left text-white font-semibold p-2 rounded-md w-full ${
              task.isCompleted && "line-through"
            }`}
          >
            {task.title}
          </button>

          <TasksListButtons
            onClick={() => onSeeDetailsClick(task)}
            className="bg-pink-500 text-white p-2 rounded-md"
          >
            <ChevronRight />
          </TasksListButtons>
          <TasksListButtons
            onClick={() => onDeleteTaskClick(task.id)}
            className="bg-pink-500 text-white p-2 rounded-md"
          >
            <TrashIcon />
          </TasksListButtons>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
