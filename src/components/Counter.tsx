import type { FilterStatus } from "../types";
import style from "../styles/Counter.module.css"
interface CounterProps {
  total: number;
  completed: number;
  currentFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
}

export function Counter({
  total,
  completed,
  currentFilter,
  onFilterChange,
}: CounterProps) {
  const active = Math.max(0, total - completed);
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className={style["counter"]} aria-label="Статистика та фільтри">
      <div className={style["counter__grid"]}>
        <div
          className={style["counter__card"] + " " + style["counter__card--total"]}
          onClick={() => onFilterChange("all")}
          role="button"
          tabIndex={0}
          title="Показати всі завдання"
        >
          <span className={style["counter__label"]}>Всього</span>
          <span className={style["counter__value"]}>{total}</span>
        </div>

        <div
          className={style["counter__card"] + " " + style["counter__card--active"]}
          onClick={() => onFilterChange("active")}
          role="button"
          tabIndex={0}
          title="Показати тільки активні"
        >
          <span className={style["counter__label"]}>В процесі</span>
          <span className={style["counter__value"]}>{active}</span>
        </div>

        <div
          className={style["counter__card"] + " " + style["counter__card--completed"]}
          onClick={() => onFilterChange("completed")}
          role="button"
          tabIndex={0}
          title="Показати тільки виконані"
        >
          <span className={style["counter__label"]}>Виконано</span>
          <span className={style["counter__value"]}>{completed}</span>
        </div>
      </div>

      <div className={style["counter__progress"]}>
        <div className={style["counter__progress-info"]}>
          <span className={style["counter__progress-label"]}>Прогрес виконання</span>
          <span className={style["counter__progress-value"]}>{percentage}%</span>
        </div>
        <div className={style["counter__progress-bar"]}>
          <div
            className={style["counter__progress-fill"]}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </section>
  );
}