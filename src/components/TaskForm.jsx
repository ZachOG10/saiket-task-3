import { useState } from "react";

function TaskForm({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    if (text.trim() === "") return; // ignore empty tasks
    onAdd(text.trim());
    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a task"
        aria-label="New task"
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TaskForm;