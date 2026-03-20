import { useState } from "react";
import axios from "axios";

const API = "https://task-manager-backend-ay3d.onrender.com/api/tasks";

function TaskForm({ fetchTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title) return alert("Title required");

    await axios.post(API, { title, description });

    setTitle("");
    setDescription("");
    fetchTasks();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-lg shadow mb-4"
    >
      <input
        type="text"
        placeholder="Task title"
        className="border p-2 w-full mb-2 rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        className="border p-2 w-full mb-2 rounded"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded w-full">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;