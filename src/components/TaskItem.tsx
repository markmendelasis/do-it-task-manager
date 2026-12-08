import type { Task } from "../types/Task";
import { motion } from "framer-motion";

interface Props {
  task: Task;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
}

function TaskItem({ task, toggleTask, deleteTask }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="flex justify-between items-center p-3 border rounded-lg mb-2"
    >
      <div>
        <div
          onClick={() => toggleTask(task.id)}
          className={`cursor-pointer ${
            task.completed ? "line-through text-gray-400" : ""
          }`}
        >
          {task.text}
        </div>

        <div className="text-sm text-gray-400">
          {task.category} • {task.dueDate && `Due: ${task.dueDate}`}
        </div>
      </div>

      <button onClick={() => deleteTask(task.id)} className="text-red-500">
        Delete
      </button>
    </motion.div>
  );
}

export default TaskItem;
