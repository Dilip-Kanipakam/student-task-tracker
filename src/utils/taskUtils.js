// src/utils/taskUtils.js

// Calculate completion %
export const calculateCompletion = (completed, total) => {
  return total > 0 ? (completed / total) * 100 : 0;
};

// Filter tasks by status or keyword
export function filterTasks(tasks, status, keyword = "") {
  return tasks.filter((task) => {
    const matchStatus =
      status === "all"
        ? true
        : status === "completed"
        ? task.completed
        : !task.completed;
    const matchKeyword = task.title
      .toLowerCase()
      .includes(keyword.toLowerCase());
    return matchStatus && matchKeyword;
  });
}

// Promise simulation for async saving
export const saveTask = (task) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Saved task:", task);
      resolve({ success: true });
    }, 500);
  });
};

// Local storage helpers
export const loadFromStorage = () => {
  const data = localStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];
};

export const saveToStorage = (tasks) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};
