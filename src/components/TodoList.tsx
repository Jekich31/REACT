import type { Task } from "../types";
import { TodoItem } from "./TodoItem";
import style from "../styles/TodoList.module.css";
interface TodoListProps {
  tasks: Task[];
  onToggleTask: (id: number | string) => void;
  onDeleteTask: (id: number | string) => void;
}

export function TodoList({ tasks, onToggleTask, onDeleteTask }: TodoListProps) {
  if (tasks.length === 0) {
    return (
      <div className={style["todo-list-empty"]}>
        <div className={style["todo-list-empty__icon"]}>✨</div>
        <h3 className={style["todo-list-empty__title"]}>Завдань не знайдено</h3>
        <p className={style["todo-list-empty__subtitle"]}>
          У цьому списку поки що немає справ. Додайте нове завдання вище!
        </p>
      </div>
    );
  }

  return (
    <ul className={style["todo-list"]}>
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </ul>
  );
}