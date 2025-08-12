import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useTasks } from "../context/TaskContext";
import Column from "./Column";

export default function Board() {
  const { moveTask } = useTasks();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const taskId = active.id;
    const sourceColumn = active.data.current.columnId;
    const targetColumn = over.data.current.columnId;

    if (sourceColumn !== targetColumn) {
      moveTask(taskId, sourceColumn, targetColumn);
    }
  };

  const columns = [
    { id: "todo", title: "To Do" },
    { id: "inprogress", title: "In Progress" },
    { id: "done", title: "Done" },
  ];

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map(col => (
          <Column key={col.id} columnId={col.id} title={col.title} />
        ))}
      </div>
    </DndContext>
  );
}
