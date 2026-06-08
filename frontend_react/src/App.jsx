import React, { useId, useMemo, useState } from "react";

/**
 * Simple todo shape used by the UI.
 * @typedef {{ id: string, title: string, completed: boolean, createdAt: number }} Todo
 */

function createTodo(title) {
  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title,
    completed: false,
    createdAt: Date.now()
  };
}

export default function App() {
  const inputId = useId();

  /** @type {[Todo[], Function]} */
  const [todos, setTodos] = useState(() => [
    createTodo("Review today’s tasks"),
    createTodo("Ship a clean UI"),
    { ...createTodo("Mark todos as complete"), completed: true }
  ]);

  const [draft, setDraft] = useState("");

  const remainingCount = useMemo(
    () => todos.reduce((count, t) => count + (t.completed ? 0 : 1), 0),
    [todos]
  );

  const completedCount = useMemo(
    () => todos.reduce((count, t) => count + (t.completed ? 1 : 0), 0),
    [todos]
  );

  function handleSubmit(e) {
    e.preventDefault();

    const trimmed = draft.trim();
    if (!trimmed) return;

    setTodos((prev) => [createTodo(trimmed), ...prev]);
    setDraft("");
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main className="page">
      <section className="card" aria-label="Todo app">
        <header className="cardHeader">
          <div className="titleBlock">
            <h1 className="title">Todo</h1>
            <p className="subtitle">
              Keep it simple. Add tasks, mark them done, and remove them when
              you’re finished.
            </p>
          </div>

          <div className="stats" aria-label="Todo statistics">
            <div className="statChip" title="Remaining">
              <span className="statValue">{remainingCount}</span>
              <span className="statLabel">left</span>
            </div>
            <div className="statChip statChipMuted" title="Completed">
              <span className="statValue">{completedCount}</span>
              <span className="statLabel">done</span>
            </div>
          </div>
        </header>

        <form className="composer" onSubmit={handleSubmit}>
          <label className="srOnly" htmlFor={inputId}>
            Add a new todo
          </label>

          <input
            id={inputId}
            className="input"
            type="text"
            inputMode="text"
            autoComplete="off"
            placeholder="Add a task…"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />

          <button className="btn btnPrimary" type="submit">
            Add
          </button>
        </form>

        <div className="list" role="list" aria-label="Todo list">
          {todos.length === 0 ? (
            <div className="emptyState" role="status" aria-live="polite">
              <div className="emptyTitle">Nothing here yet</div>
              <div className="emptyHint">Add your first todo above.</div>
            </div>
          ) : (
            todos.map((t) => (
              <div className="todoRow" role="listitem" key={t.id}>
                <button
                  type="button"
                  className={`check ${t.completed ? "checkOn" : ""}`}
                  aria-pressed={t.completed}
                  aria-label={t.completed ? "Mark as not done" : "Mark as done"}
                  onClick={() => toggleTodo(t.id)}
                >
                  <span className="checkIcon" aria-hidden="true">
                    ✓
                  </span>
                </button>

                <div className="todoTextCol">
                  <div className={`todoTitle ${t.completed ? "done" : ""}`}>
                    {t.title}
                  </div>
                </div>

                <button
                  type="button"
                  className="iconBtn danger"
                  aria-label="Delete todo"
                  onClick={() => deleteTodo(t.id)}
                >
                  <span aria-hidden="true">Delete</span>
                </button>
              </div>
            ))
          )}
        </div>

        <footer className="cardFooter" aria-label="Todo footer">
          <div className="footerHint">
            Tip: press <kbd>Enter</kbd> to add quickly.
          </div>
        </footer>
      </section>
    </main>
  );
}
