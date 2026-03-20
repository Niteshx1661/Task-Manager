// import { useEffect, useState } from "react";
// import axios from "axios";
// import TaskForm from "./components/TaskForm";
// import TaskList from "./components/TaskList";

// const API = "http://localhost:5000/api/tasks";

// function App() {
//   const [tasks, setTasks] = useState([]);

//   const fetchTasks = async () => {
//     const res = await axios.get(API);
//     setTasks(res.data);
//   };

//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <div className="max-w-2xl mx-auto">
//         <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
//           Task Manager 🚀
//         </h1>

//         <TaskForm fetchTasks={fetchTasks} />
//         <TaskList tasks={tasks} fetchTasks={fetchTasks} />
//       </div>
//     </div>
//   );
// }

// export default App;



import { useEffect, useState } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const API = "https://task-manager-backend-ay3d.onrender.com/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.status;
    if (filter === "pending") return !task.status;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto">
        
        <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-500 to-purple-600 text-transparent bg-clip-text">
          Task Manager 🚀
        </h1>

        <TaskForm fetchTasks={fetchTasks} />

        {/* FILTER BUTTONS */}
        <div className="flex justify-center gap-2 mb-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 rounded ${
              filter === "all" ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            All
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={`px-3 py-1 rounded ${
              filter === "completed"
                ? "bg-green-500 text-white"
                : "bg-gray-200"
            }`}
          >
            Completed
          </button>

          <button
            onClick={() => setFilter("pending")}
            className={`px-3 py-1 rounded ${
              filter === "pending"
                ? "bg-yellow-500 text-white"
                : "bg-gray-200"
            }`}
          >
            Pending
          </button>
        </div>

        <TaskList tasks={filteredTasks} fetchTasks={fetchTasks} />
      </div>
    </div>
  );
}

export default App;