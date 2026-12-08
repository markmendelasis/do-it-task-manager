import type { Task } from "../types/Task";
import TaskItem from "./TaskItem";
import { AnimatePresence } from "framer-motion";
import { Draggable } from "@hello-pangea/dnd";

interface Props {
  tasks: Task[];
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
}

function TaskList({ tasks, toggleTask, deleteTask }: Props) {
  return (
    <div>
      <AnimatePresence>
        {tasks.map((task, index) => (
          <Draggable
            key={task.id}
            draggableId={task.id.toString()}
            index={index}
          >
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.draggableProps}
                {...provided.dragHandleProps}
              >
                <TaskItem
                  task={task}
                  toggleTask={toggleTask}
                  deleteTask={deleteTask}
                />
              </div>
            )}
          </Draggable>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default TaskList;
