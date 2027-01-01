import { useState } from "react";

// PROPS: the student's data, plus "onRemove" and "onSave" functions from the parent.
// STATE: "isEditing" and the draft values belong to this card only, because no other
// component needs to know whether this card is being edited.
function StudentCard({ name, age, course, onRemove, onSave }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState({ name, age, course });

  function startEditing() {
    setDraft({ name, age, course }); // start from the latest props
    setIsEditing(true);
  }

  function handleChange(e) {
    setDraft({ ...draft, [e.target.name]: e.target.value });
  }

  function handleSave() {
    if (!draft.name || !draft.age || !draft.course) return;
    onSave({ ...draft, age: Number(draft.age) }); // tell the parent to update ITS state
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <div className="student">
        <div className="form edit">
          <input name="name" value={draft.name} onChange={handleChange} />
          <input name="age" type="number" value={draft.age} onChange={handleChange} />
          <input name="course" value={draft.course} onChange={handleChange} />
        </div>
        <div className="actions">
          <button onClick={handleSave}>Save</button>
          <button className="secondary" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="student">
      <div>
        <strong>{name}</strong>
        <span>
          Age: {age} | Course: {course}
        </span>
      </div>
      <div className="actions">
        <button className="secondary" onClick={startEditing}>
          Edit
        </button>
        <button className="danger" onClick={onRemove}>
          Remove
        </button>
      </div>
    </div>
  );
}

export default StudentCard;
