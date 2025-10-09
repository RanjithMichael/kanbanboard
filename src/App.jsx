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
      <div className="flex flex-col md:flex-row items-center gap-4 mb-8 bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-md">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
          className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/3 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/3 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <button
          onClick={handleAddTask}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium shadow-sm hover:bg-blue-700 hover:shadow-md transition duration-200"
        >
          Add
        </button>
      </div>
    );
}

export default function App() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 flex flex-col">
        {/* Header */}
        <header className="py-6 shadow bg-white/70 backdrop-blur-md">
          <h1 className="text-3xl font-extrabold text-center text-gray-800 tracking-wide">
            Kanban Board ✨
          </h1>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto p-6 flex-1 w-full">
          <TaskInput />
          <Board />
        </main>
      </div>
    </TaskProvider>
  );
}
