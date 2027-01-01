import { useState } from "react";

// STATE: the form keeps its own input values in state (controlled inputs).
// PROPS: "onAdd" is a function from the parent that receives the new student.
function AddStudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !age || !course) return;
    onAdd({ name, age: Number(age), course });
    setName("");
    setAge("");
    setCourse("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Age" type="number" value={age} onChange={(e) => setAge(e.target.value)} />
      <input placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} />
      <button type="submit">Add Student</button>
    </form>
  );
}

export default AddStudentForm;
