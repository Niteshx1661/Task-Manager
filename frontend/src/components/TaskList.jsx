// import axios from "axios";

// const API = "http://localhost:5000/api/tasks";

// function TaskList({ tasks, fetchTasks }) {

//   const toggleStatus = async (task) => {
//     await axios.put(`${API}/${task._id}`, {
//       status: !task.status,
//     });
//     fetchTasks();
//   };

//   const deleteTask = async (id) => {
//     await axios.delete(`${API}/${id}`);
//     fetchTasks();
//   };

//   return (
//     <div className="grid gap-3">
//       {tasks.map((task) => (
//         <div
//           key={task._id}
//           className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
//         >
//           <div>
//             <h2
//               className={`font-semibold text-lg ${
//                 task.status ? "line-through text-gray-400" : ""
//               }`}
//             >
//               {task.title}
//             </h2>
//             <p className="text-sm text-gray-600">{task.description}</p>
//           </div>

//           <div className="flex gap-2">
//             <button
//               onClick={() => toggleStatus(task)}
//               className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
//             >
//               {task.status ? "Undo" : "Done"}
//             </button>

//             <button
//               onClick={() => deleteTask(task._id)}
//               className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
//             >
//               Delete
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default TaskList;





import axios from "axios";

const API = "https://task-manager-backend-ay3d.onrender.com/api/tasks";

function TaskList({ tasks, fetchTasks }) {

  const toggleStatus = async (task) => {
    await axios.put(`${API}/${task._id}`, {
      status: !task.status,
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };

  if (tasks.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-4">
        No tasks found 🚫
      </p>
    );
  }

  return (
    <div className="grid gap-4">
      {tasks.map((task) => (
        <div
          key={task._id}
          className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 border"
        >
          <div>
            <h2
              className={`font-semibold text-lg ${
                task.status ? "line-through text-gray-400" : ""
              }`}
            >
              {task.title}
            </h2>

            <p className="text-sm text-gray-600">
              {task.description}
            </p>


            <p className="text-xs text-gray-400 mt-1">
              {new Date(task.created_at).toLocaleString()}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => toggleStatus(task)}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-3 py-1 rounded"
            >
              {task.status ? "Undo" : "Done"}
            </button>

            <button
              onClick={() => deleteTask(task._id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;