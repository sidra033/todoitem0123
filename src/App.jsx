import { useState } from "react";
import Counter from "./components/Counter";
import Greeting from "./components/Greeting";
import StudentCard from "./components/StudentCard";
import AddStudentForm from "./components/AddStudentForm";
import ThemeToggle from "./components/ThemeToggle";
import TodoList from "./components/TodoList";
import { ThemeContext } from "./ThemeContext";
import { useLocalStorage } from "./hooks/useLocalStorage";

function App() {
  // STATE in the parent.
  // useLocalStorage works like useState, but the value survives a page refresh.
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [userName, setUserName] = useState("");
  const [students, setStudents] = useLocalStorage("students", [
    { id: 1, name: "Ali", age: 20, course: "React" },
    { id: 2, name: "Sara", age: 22, course: "JavaScript" },
  ]);

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  function addStudent(student) {
    setStudents([...students, { ...student, id: Date.now() }]);
  }

  function updateStudent(id, changes) {
    setStudents(students.map((s) => (s.id === id ? { ...s, ...changes } : s)));
  }

  function removeStudent(id) {
    setStudents(students.filter((s) => s.id !== id));
  }

  return (
    // CONTEXT: every component inside can read { theme, toggleTheme } with useContext,
    // with no props needed.
    <ThemeContext value={{ theme, toggleTheme }}>
    <div className={`app ${theme}`}>
      <div className="container">
        <header>
          <h1>React Props &amp; State Demo</h1>
          {/* No props here: ThemeToggle gets the theme from context */}
          <ThemeToggle />
        </header>

        {/* 1. State in parent -> passed to child as a prop */}
        <section>
          <h2>1. Greeting (state → props)</h2>
          <input
            placeholder="Type your name..."
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
          <Greeting name={userName} />
        </section>

        {/* 2. Same component, different props, each with its own state */}
        <section>
          <h2>2. Counters (each has its own state)</h2>
          <div className="row">
            <Counter title="Count by 1" step={1} />
            <Counter title="Count by 5" step={5} />
            <Counter title="Count by 10" step={10} />
          </div>
        </section>

        {/* 3. List in state, functions passed down as props */}
        <section>
          <h2>3. Students ({students.length})</h2>
          <AddStudentForm onAdd={addStudent} />
          {students.length === 0 && <p>No students yet.</p>}
          {students.map((s) => (
            <StudentCard
              key={s.id}
              name={s.name}
              age={s.age}
              course={s.course}
              onRemove={() => removeStudent(s.id)}
              onSave={(changes) => updateStudent(s.id, changes)}
            />
          ))}
        </section>

        {/* 4. A component that manages its own list in state */}
        <section>
          <h2>4. Todo List (state + props together)</h2>
          <TodoList />
        </section>
      </div>
    </div>
    </ThemeContext>
  );
}

export default App;
