import { useDroppable } from "@dnd-kit/core";
import { useTasks } from "../context/TaskContext";
import TaskCard from "./TaskCard";

export default function Column({ columnId, title }) {
  const { tasks } = useTasks();
  const columnTasks = tasks[columnId] || [];

  const { setNodeRef } = useDroppable({
    id: columnId,
    data: {
      columnId,
    },
  });

  return (
    <div
      ref={setNodeRef}
      className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-4 shadow-md min-h-[250px] flex flex-col"
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-200">
        {title}
      </h2>

      {columnTasks.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 italic text-center mt-8">
          No tasks
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {columnTasks.map((task) => (
            <TaskCard key={task.id} task={task} columnId={columnId} />
          ))}
        </div>
      )}
    </div>
  );
}
