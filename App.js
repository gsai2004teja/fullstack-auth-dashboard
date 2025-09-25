import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

 const signup = async () => {
  try {
    await axios.post("http://localhost:5000/signup", { username, password });
    alert("Signup success! Now login.");
  } catch (err) {
    console.error("Signup error:", err.response?.data || err.message);
    alert("Signup failed");
  }
};


  const login = async () => {
    const res = await axios.post("http://localhost:5000/login", { username, password });
    setToken(res.data.token);
  };

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks", {
      headers: { Authorization: token },
    });
    setTasks(res.data);
  };

  const addTask = async () => {
    await axios.post("http://localhost:5000/tasks", { title }, {
      headers: { Authorization: token },
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`, {
      headers: { Authorization: token },
    });
    fetchTasks();
  };

  useEffect(() => {
    if (token) fetchTasks();
  }, [token]);

  return (
    <div className="p-5 max-w-md mx-auto">
      {!token ? (
        <div className="space-y-2">
          <input className="border p-2 w-full" placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
          <input className="border p-2 w-full" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
          <button className="bg-blue-500 text-white p-2 w-full" onClick={signup}>Signup</button>
          <button className="bg-green-500 text-white p-2 w-full" onClick={login}>Login</button>
        </div>
      ) : (
        <div>
          <h2 className="text-xl mb-3">Tasks</h2>
          <div className="flex gap-2">
            <input className="border p-2 flex-grow" placeholder="New Task" onChange={(e) => setTitle(e.target.value)} />
            <button className="bg-blue-500 text-white p-2" onClick={addTask}>Add</button>
          </div>
          <ul className="mt-3">
            {tasks.map((t) => (
              <li key={t._id} className="flex justify-between border p-2 my-1">
                {t.title}
                <button className="text-red-500" onClick={() => deleteTask(t._id)}>X</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
