import { useState } from "react";
import { Check, ChevronDown, Plus, Waves } from "lucide-react";
import TaskCard from "./components/TaskCard.js";
import "./App.css";

const starterTasks = [
  {
    id: "launch-window",
    title: "Confirm launch window with the river guide",
    detail: "Check the latest gauge reading and meet-up time with the lead guide.",
    category: "LOGISTICS",
    priority: "High",
    completed: false,
  },
  {
    id: "safety-gear",
    title: "Inspect PFDs, helmets & throw bags",
    detail: "Count the crew set, check each fit, and stage safety gear by the trailer.",
    category: "SAFETY GEAR",
    priority: "Medium",
    completed: false,
  },
  {
    id: "dry-bags",
    title: "Pack dry bags and warm layers",
    detail: "Label personal kits and keep a change of clothes ready for take-out.",
    category: "CREW KIT",
    priority: "Low",
    completed: false,
  },
];

export default function App() {
  const [tasks, setTasks] = useState(starterTasks);
  const [taskInput, setTaskInput] = useState("");
  const [priorityInput, setPriorityInput] = useState("Medium");

  const completedCount = tasks.filter((task) => task.completed).length;
  const remainingCount = tasks.length - completedCount;
  const completionPercent = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  function handleAddTask(event) {
    event.preventDefault();
    const title = taskInput.trim();
    if (!title) return;

    const newTask = {
      id: crypto.randomUUID(),
      title,
      detail: "Added to the crew checklist.",
      category: "CREW CHECKLIST",
      priority: priorityInput,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
  }

  function handleToggleTask(taskId) {
    setTasks(tasks.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task)));
  }

  function handleDeleteTask(taskId) {
    setTasks(tasks.filter((task) => task.id !== taskId));
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="River Rush home">
          <Waves size={18} aria-hidden="true" />
          <span className="brand-name">River Rush</span>
        </a>
        <div className="topbar-right">
          <span>FIELD SEASON 2026</span>
          <span className="topbar-divider" />
          <span>CREW 08</span>
        </div>
      </header>

      <main id="top" className="page-content">
        <section className="page-heading" aria-labelledby="page-title">
          <div>
            <p className="eyebrow">RAFTING TRIP PREPARATION</p>
            <h1 id="page-title">Trip prep board</h1>
            <p className="page-description">Middle Fork <span>·</span> Class III–IV <span>·</span> Full day</p>
          </div>
          <div className="trip-status"><span className="season-dot" /> Pre-launch checklist</div>
        </section>

        <section className="board-section" aria-labelledby="board-heading">
          <div className="section-heading-row">
            <div>
              <p className="section-kicker">CREW 08</p>
              <h2 id="board-heading">Preparation tasks</h2>
            </div>
            <div className="completion-summary" aria-live="polite">
              <div className="summary-counts">
                <span className="summary-number">{remainingCount}</span>
                <span className="summary-label">REMAINING</span>
                <span className="summary-separator">/</span>
                <span className="summary-number completed-number">{completedCount}</span>
                <span className="summary-label">DONE</span>
              </div>
              <div className="progress-track" role="progressbar" aria-label="Checklist completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow={completionPercent}>
                <span className="progress-fill" style={{ width: `${completionPercent}%` }} />
              </div>
            </div>
          </div>

          <form className="add-task-form" onSubmit={handleAddTask}>
            <label className="task-input-wrap">
              <span className="sr-only">Add a trip preparation task</span>
              <input
                type="text"
                value={taskInput}
                onChange={(event) => setTaskInput(event.target.value)}
                placeholder="Add a task to the crew checklist..."
                maxLength={100}
              />
            </label>
            <label className="priority-select-wrap">
              <span className="sr-only">Task priority</span>
              <select value={priorityInput} onChange={(event) => setPriorityInput(event.target.value)}>
                <option value="High">High priority</option>
                <option value="Medium">Medium priority</option>
                <option value="Low">Low priority</option>
              </select>
              <ChevronDown size={15} aria-hidden="true" />
            </label>
            <button className="add-button" type="submit"><Plus size={17} aria-hidden="true" /><span>Add task</span></button>
          </form>

          <div className="board-meta-row">
            <span>{tasks.length} {tasks.length === 1 ? "TASK" : "TASKS"} IN THE PLAN</span>
          </div>

          {tasks.length > 0 ? (
            <div className="task-grid">
              {tasks.map((task) => (
                <TaskCard key={task.id} task={task} onToggle={handleToggleTask} onDelete={handleDeleteTask} />
              ))}
            </div>
          ) : (
            <div className="empty-board">
              <span className="empty-icon"><Check size={21} aria-hidden="true" /></span>
              <h3>All clear on the river.</h3>
              <p>Your checklist is empty. Add a trip prep task above to get the crew moving.</p>
            </div>
          )}
        </section>

        <footer className="board-footer">
          <span><Waves size={14} aria-hidden="true" /> River Rush trip operations</span>
        </footer>
      </main>
    </div>
  );
}
