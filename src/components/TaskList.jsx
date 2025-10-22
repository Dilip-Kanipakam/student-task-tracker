// src/components/TaskList.jsx
import { useState, useEffect } from "react";
import {
  calculateCompletion,
  filterTasks,
  saveTask,
  loadFromStorage,
  saveToStorage,
} from "../utils/taskUtils";

function TaskList() {
  const [tasks, setTasks] = useState(loadFromStorage());
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [editId, setEditId] = useState(null);

  // Save tasks to local storage whenever they change
  useEffect(() => {
    saveToStorage(tasks);
  }, [tasks]);

  // Add or update task
  const handleAddOrUpdate = async () => {
    if (input.trim() === "") return;

    if (editId) {
      // Update existing task
      setTasks(
        tasks.map((t) =>
          t.id === editId
            ? { ...t, title: input, priority, dueDate }
            : t
        )
      );
      setEditId(null);
    } else {
      // Add new task
      const newTask = {
        id: Date.now(),
        title: input,
        completed: false,
        priority,
        dueDate,
      };
      setTasks([...tasks, newTask]);
      await saveTask(newTask);
    }

    setInput("");
    setPriority("Medium");
    setDueDate("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };


  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };


  const editTask = (task) => {
    setInput(task.title);
    setPriority(task.priority);
    setDueDate(task.dueDate);
    setEditId(task.id);
  };

 
  const visibleTasks = filterTasks(tasks, filterStatus, searchTerm);
  const completedCount = tasks.filter((t) => t.completed).length;
  const completionRate = calculateCompletion(completedCount, tasks.length);

  return (
    <div style={styles.container}>
      <h2> Student Task Tracker</h2>

      {/* Input Section */}
      <div style={styles.inputSection}>
        <input
          type="text"
          placeholder="Enter task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={styles.input}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={styles.select}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={styles.date}
        />

        <button onClick={handleAddOrUpdate} style={styles.addBtn}>
          {editId ? " Update" : "➕ Add"}
        </button>
      </div>

      {/* Filters */}
      <div style={styles.filters}>
        <input
          type="text"
          placeholder=" Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.search}
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={styles.select}
        >
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Task List */}
      <ul style={styles.list}>
        {visibleTasks.map((t) => (
          <li
            key={t.id}
            style={{
              ...styles.taskItem,
              textDecoration: t.completed ? "line-through" : "none",
              borderLeft:
                t.priority === "High"
                  ? "5px solid #ff5252"
                  : t.priority === "Medium"
                  ? "5px solid #ffa726"
                  : "5px solid #66bb6a",
            }}
          >
            <div onClick={() => toggleTask(t.id)} style={{ cursor: "pointer" }}>
              <strong>{t.title}</strong>
              <div style={styles.meta}>
                <small>Priority: {t.priority}</small>
                {t.dueDate && <small> Due: {t.dueDate}</small>}
              </div>
            </div>

            <div style={styles.actions}>
              <button onClick={() => editTask(t)} style={styles.editBtn}>
                
              </button>
              <button onClick={() => deleteTask(t.id)} style={styles.deleteBtn}>
                
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Progress */}
      <div style={styles.progressBox}>
        <div style={styles.progressLabel}>
          Progress: {completionRate.toFixed(1)}%
        </div>
        <div style={styles.progressBar}>
          <div
            style={{
              ...styles.progressFill,
              width: `${completionRate}%`,
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "50px auto",
    padding: "25px",
    background: "#1e1e1e",
    color: "#fff",
    borderRadius: "12px",
    boxShadow: "0 0 15px rgba(0,0,0,0.3)",
  },
  inputSection: {
    display: "grid",
    gridTemplateColumns: "1fr auto auto auto",
    gap: "8px",
    marginBottom: "15px",
  },
  input: { padding: "8px", borderRadius: "6px", border: "none" },
  select: { padding: "8px", borderRadius: "6px", border: "none" },
  date: { padding: "8px", borderRadius: "6px", border: "none" },
  addBtn: {
    background: "#00c853",
    border: "none",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  filters: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
  },
  search: { flex: 1, padding: "8px", borderRadius: "6px", border: "none" },
  list: { listStyle: "none", padding: 0 },
  taskItem: {
    background: "#333",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  meta: { fontSize: "0.8em", color: "#ccc" },
  actions: { display: "flex", gap: "5px" },
  editBtn: {
    background: "#29b6f6",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  deleteBtn: {
    background: "#ef5350",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  progressBox: { marginTop: "20px" },
  progressLabel: { marginBottom: "5px", fontWeight: "bold" },
  progressBar: {
    width: "100%",
    height: "10px",
    background: "#444",
    borderRadius: "5px",
    overflow: "hidden",
  },
  progressFill: {
    height: "10px",
    background: "#00c853",
    transition: "width 0.3s ease-in-out",
  },
};

export default TaskList;
