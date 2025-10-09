import { createContext, useContext, useEffect, useState } from "react";

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : {};
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (columnId, task) => {
    setTasks(prev => ({
      ...prev,
      [columnId]: [...(prev[columnId] || []), task],
    }));
  };

  const moveTask = (taskId, fromColumn, toColumn) => {
    setTasks(prev => {
      const taskToMove = prev[fromColumn].find(t => t.id === taskId);
      return {
        ...prev,
        [fromColumn]: prev[fromColumn].filter(t => t.id !== taskId),
        [toColumn]: [...(prev[toColumn] || []), taskToMove],
      };
    });
  };

  const deleteTask = (columnId, taskId) => {
    setTasks(prev => ({
      ...prev,
      [columnId]: prev[columnId].filter(task => task.id !== taskId),
    }));
  };

  const editTask = (columnId, taskId, updatedFields) => {
    setTasks(prev => ({
      ...prev,
      [columnId]: prev[columnId].map(task =>
        task.id === taskId ? { ...task, ...updatedFields } : task
      ),
    }));
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        moveTask,
        deleteTask,
        editTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
