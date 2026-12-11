import { Check, Trash2 } from "lucide-react";

export default function TaskCard({ task, onToggle, onDelete }) {
  return (
    <article className={`task-card${task.completed ? " is-complete" : ""}`}>
      <div className="task-card-top">
        <button
          className="task-toggle"
          type="button"
          aria-label={task.completed ? `Mark ${task.title} incomplete` : `Mark ${task.title} complete`}
          aria-pressed={task.completed}
          onClick={() => onToggle(task.id)}
        >
          {task.completed && <Check size={14} aria-hidden="true" />}
        </button>
        <div className="task-card-main">
          <span className="task-category">{task.category}</span>
          <h3>{task.title}</h3>
          <p>{task.detail}</p>
        </div>
      </div>
      <div className="task-card-footer">
        <span className={`priority priority-${task.priority.toLowerCase()}`}>
          {task.priority} priority
        </span>
        <button
          className="delete-button"
          type="button"
          aria-label={`Delete ${task.title}`}
          onClick={() => onDelete(task.id)}
        >
          <Trash2 size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
