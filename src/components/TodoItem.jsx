// PROPS only: one todo, plus two functions to tell the parent (TodoList) to change its state.
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo">
      <label className={todo.done ? "done" : ""}>
        <input type="checkbox" checked={todo.done} onChange={onToggle} />
        {todo.text}
      </label>
      <button className="danger" onClick={onDelete}>
        Delete
      </button>
    </li>
  );
}

export default TodoItem;
