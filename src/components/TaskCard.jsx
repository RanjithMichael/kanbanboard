import { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import { useTasks } from "../context/TaskContext";
import { Pencil, Trash2, Check, X } from "lucide-react";

export default function TaskCard({ task, columnId }) {
  const { deleteTask, editTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description || "");

  const { attributes, listeners, setNodeRef } = useDraggable({
    id: task.id,
    data: {
      columnId,
    },
  });

  const handleSave = () => {
    editTask(columnId, task.id, {
      title: editedTitle,
      description: editedDescription,
    });
    setIsEditing(false);
  };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className="bg-white border rounded p-3 mb-3 shadow-sm cursor-grab"
    >
      {isEditing ? (
        <div className="flex flex-col gap-2">
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="border rounded p-1 w-full"
            placeholder="Task title"
          />
          <textarea
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            className="border rounded p-1 w-full"
            placeholder="Task description"
          />
          <div className="flex justify-end gap-2">
            <button
              onClick={handleSave}
              className="text-green-600 hover:text-green-800"
              title="Save"
            >
              <Check size={18} />
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="text-gray-500 hover:text-gray-700"
              title="Cancel"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      ) : (
        <div>
          <h3 className="font-medium text-gray-800">{task.title}</h3>
          {task.description && (
            <p className="text-sm text-gray-600">{task.description}</p>
          )}
          <div className="flex justify-end gap-2 mt-2">
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-600 hover:text-blue-800"
              title="Edit"
            >
              <Pencil size={18} />
            </button>
            <button
              onClick={() => deleteTask(columnId, task.id)}
              className="text-red-600 hover:text-red-800"
              title="Delete"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

