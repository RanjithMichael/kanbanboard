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
      className="bg-gray-100 rounded-lg p-4 shadow-md min-h-[200px]"
    >
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      {columnTasks.length === 0 ? (
        <p className="text-gray-500 italic">No tasks</p>
      ) : (
        columnTasks.map(task => (
          <TaskCard key={task.id} task={task} columnId={columnId} />
        ))
      )}
    </div>
  );
}