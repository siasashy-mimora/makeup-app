import { useState } from "react";
import RoleStart from "./rolestart";
import Login from "./Login";

function App() {
  const [role, setRole] = useState(null);
  const [user, setUser] = useState(null);

  if (!role) {
    return <RoleStart onSelect={setRole} />;
  }

  if (!user) {
    return <Login onLogin={setUser} selectedRole={role} />;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome, {user.email}</h1>
      <p>Role: {role}</p>
      <button
        onClick={() => {
          setUser(null);
          setRole(null);
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default App;
