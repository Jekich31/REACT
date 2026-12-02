import { useState, type FormEvent } from "react";
import type { Priority } from "../types";
import styles from "../styles/TaskForm.module.css";

interface TaskFormProps {
  onAddTask: (taskData: {
    text: string;
    priority: Priority;
    date: string;
  }) => void;
}

export function TaskForm({ onAddTask }: TaskFormProps) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<Priority>("normal");
  const [date, setDate] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedText = text.trim();
    if (!trimmedText) return;

    onAddTask({
      text: trimmedText,
      priority,
      date,
    });

    setText("");
    setPriority("normal");
    setDate("");
  };

  return (
    <form className={styles["task-form"]} onSubmit={handleSubmit}>
      <div className={styles["task-form__input-group"]}>
        <input
          type="text"
          className={styles["task-form__input"]}
          placeholder="Що потрібно зробити?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoComplete="off"
        />
      </div>

      <div className={styles["task-form__controls"]}>
        <div className={styles["task-form__group"]}>
          <label className={styles["task-form__label"]} htmlFor="priority-select">
            Пріоритет:
          </label>
          <select
            id="priority-select"
            className={styles["task-form__select"]}
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="low">🟢 Низький</option>
            <option value="normal">🟡 Звичайний</option>
            <option value="high">🔴 Високий</option>
          </select>
        </div>

        <div className={styles["task-form__group"]}>
          <label className={styles["task-form__label"]} htmlFor="deadline-input">
            Дедлайн:
          </label>
          <input
            id="deadline-input"
            type="date"
            className={styles["task-form__date"]}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <button type="submit" className={styles["task-form__submit-btn"]}>
          <span className={styles["task-form__btn-icon"]}>＋</span>
          <span>Додати</span>
        </button>
      </div>
    </form>
  );
}