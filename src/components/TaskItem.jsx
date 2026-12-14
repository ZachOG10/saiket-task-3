import { useState } from "react";

function TaskItem({ task, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);

  function startEditing() {
    setDraft(task.text);
    setIsEditing(true);
  }

  function handleSave(e) {
    e.preventDefault();
    if (draft.trim() === "") return;
    onEdit(task.id, draft.trim());
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <li>
        <form onSubmit={handleSave}>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Edit task"
          />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </form>
      </li>
    );
  }

  return (
    <li>
      <span>{task.text}</span>
      <button onClick={startEditing}>Edit</button>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}

export default TaskItem;