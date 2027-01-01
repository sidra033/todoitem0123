import { useState } from "react";

// PROPS: "title" and "step" are passed in from the parent (App.jsx)
// STATE: "count" belongs to this component and changes when buttons are clicked
function Counter({ title, step = 1 }) {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2>{title}</h2>
      <p className="count">{count}</p>
      <div className="row">
        <button onClick={() => setCount(count - step)}>- {step}</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={() => setCount(count + step)}>+ {step}</button>
      </div>
    </div>
  );
}

export default Counter;
