import type { Task, Priority } from "../types";
import style from "../styles/TodoItem.module.css";
interface TodoItemProps {
  task: Task;
  onToggleTask: (id: number | string) => void;
  onDeleteTask: (id: number | string) => void;
}

const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Низький",
  normal: "Звичайний",
  high: "Високий",
};

const TODAY_STRING = new Date().toISOString().slice(0, 10);

export function TodoItem({ task, onToggleTask, onDeleteTask }: TodoItemProps) {

  const isOverdue = Boolean(
    task.isOverdue ??
    (!task.completed && task.date && task.date < TODAY_STRING)
  );

  const itemClasses = [
    style["todo-item"],
    `todo-item--${task.priority}`,
    task.completed ? style["todo-item--completed"] : "",
    isOverdue ? style["todo-item--overdue"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li className={itemClasses}>
      {/* Чекбокс виконання */}
      <label
        className={style["todo-item__checkbox-label"]}
        title={task.completed ? "Позначити як невиконане" : "Позначити як виконане"}
      >
        <input
          type="checkbox"
          className={style["todo-item__checkbox"]}
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />
      </label>

      {/* Текстовий вміст та метадані */}
      <div className={style["todo-item__content"]}>
        <p className={style["todo-item__text"]}>{task.text}</p>
        <div className={style["todo-item__meta"]}>
          <span className={style[`todo-item__badge todo-item__badge--${task.priority}`]}>
            {PRIORITY_LABELS[task.priority]}
          </span>

          {task.date && (
            <span
              className={style[`todo-item__date ${isOverdue ? "todo-item__date--overdue" : ""
                }`]}
            >
              📅 {task.date}
              {isOverdue && (
                <span className={style["todo-item__overdue-alert"]}>⚠️ Прострочено</span>
              )}
            </span>
          )}
        </div>
      </div>

      {/* Кнопка видалення завдання */}
      <button
        type="button"
        className={style["todo-item__delete-btn"]}
        title="Видалити завдання"
        onClick={() => onDeleteTask(task.id)}
      >
        🗑️
      </button>
    </li>
  );
}