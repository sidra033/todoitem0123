import { useState } from "react";
import TodoItem from "./TodoItem";
import { useLocalStorage } from "../hooks/useLocalStorage";

// STATE: the list of todos, the text being typed, and the current filter all live here.
// The todos are saved in localStorage; the typed text and filter don't need to be.
// PROPS: each todo is passed down to <TodoItem>, along with functions to change it.
function TodoList() {
  const [todos, setTodos] = useLocalStorage("todos", [
    { id: 1, text: "Learn props", done: true },
    { id: 2, text: "Learn state", done: false },
  ]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); // "all" | "active" | "done"

  function addTodo(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }]);
    setText("");
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  // Derived value: calculated from state, so it doesn't need its own useState.
  const visibleTodos = todos.filter((t) =>
    filter === "active" ? !t.done : filter === "done" ? t.done : true
  );
  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div>
      <form className="form" onSubmit={addTodo}>
        <input
          placeholder="What do you need to do?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <div className="filters">
        {["all", "active", "done"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : "secondary"}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
        <span className="muted">{remaining} left</span>
      </div>

      <ul className="todos">
        {visibleTodos.map((t) => (
          <TodoItem
            key={t.id}
            todo={t}
            onToggle={() => toggleTodo(t.id)}
            onDelete={() => deleteTodo(t.id)}
          />
        ))}
      </ul>
      {visibleTodos.length === 0 && <p className="muted">Nothing here.</p>}
    </div>
  );
}

export default TodoList;
