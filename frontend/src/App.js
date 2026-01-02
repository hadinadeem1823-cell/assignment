import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/api/users")

      .then(res => {
        if (!res.ok) throw new Error("Backend error");
        return res.json();
      })
      .then(data => setUsers(data))
      .catch(() => setError("Backend se data nahi aa raha"));
  }, []);

  return (
    <div className="app">
      <h1 className="title">User List</h1>

      {error && <p className="error">{error}</p>}

      <div className="users">
        {users.map(user => (
          <div className="user-card" key={user.id}>
            <p className="name">{user.name}</p>
            <p className="meta">{user.age} | {user.course}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
