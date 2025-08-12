import { useDraggable } from "@dnd-kit/core";

export default function TaskCard({ task, columnId }) {
  const { attributes, listeners, setNodeRef } = useDraggable({
    id: task.id,
    data: {
      columnId,
    },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className="bg-white border rounded p-3 mb-3 shadow-sm cursor-grab"
    >
      <h3 className="font-medium text-gray-800">{task.title}</h3>
      <p className="text-sm text-gray-600">{task.description}</p>
    </div>
  );
}