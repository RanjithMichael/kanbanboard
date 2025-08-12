import { useState } from "react";
import { TaskProvider, useTasks } from "./context/TaskContext";
import Board from "./components/Board";
import { v4 as uuidv4 } from "uuid";

function TaskInput() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const { addTask } = useTasks();

  const handleAddTask = () => {
    if (!title.trim()) return;

    const newTask = {
      id: uuidv4(),
      title,
      description,
    };

    addTask("todo", newTask);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        className="border border-gray-300 rounded px-4 py-2 w-full md:w-1/3"
      />
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        className="border border-gray-300 rounded px-4 py-2 w-full md:w-1/3"
      />
      <button
        onClick={handleAddTask}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Add
      </button>
    </div>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Kanban Board
        </h1>
        <TaskInput />
        <Board />
      </div>
    </TaskProvider>
  );
}