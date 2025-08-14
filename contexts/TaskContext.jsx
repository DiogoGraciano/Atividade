import { createContext, useState, useContext } from "react";

export const TaskContext = createContext({
  tasks: [],
  addTask: (task) => { },
  finishTask: (task) => { },
  removeTask: (task) => { },
  clearTasks: () => { },
  getTask: (id) => { },
});

export const TaskContextProvider = ({ children }) => {
  const [tasks, setTasks] = useState([
    { id: new Date().toISOString(), description: "task", done: false, createAt: new Date().toISOString(), finishedAt: "" },
  ]);

  const addTask = (task) => {
    setTasks((prevTasks) => {
      return [...prevTasks, task];
    });
  };

  const removeTask = (task) => {
    setTasks((prevTasks) => {
      return prevTasks.filter((t) => t.id !== task.id);
    });
  };

  const finishTask = (task) => {
    setTasks((prevTasks) => {
      return [
        ...prevTasks.map((t) => {
          return t.id === task.id
            ? {
              ...task,
              done: !task.done,
              finishedAt: new Date().toISOString()
            }
            : t;
        }),
      ];
    });
  };

  const clearTasks = () => {
    setTasks([]);
  };

  const getTask = (id) => {
    return tasks.filter((t) => t.id !== id) ? tasks[0] : null
  }

  return (
    <TaskContext.Provider value={{ tasks, addTask, removeTask, finishTask, clearTasks, getTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  return useContext(TaskContext);
}
