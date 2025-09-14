import React, { useState } from "react";
import UserCardWithRoles from "./components/UserCardWithRoles";

function App() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      photo: "",
      roles: ["Student"],
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      photo: "",
      roles: ["Admin"],
    },
  ]);

  const availableRoles = ["Student", "Admin", "Teacher", "Alumni"];

  const handleApplyRoles = (userId, rolesArray) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === userId ? { ...user, roles: rolesArray } : user
      )
    );
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">User Management</h1>
      <div className="space-y-6">
        {users.map((user) => (
          <UserCardWithRoles
            key={user.id}
            user={user}
            availableRoles={availableRoles}
            onApplyRoles={handleApplyRoles}
          />
        ))}
      </div>
    </div>
  );
}

export default App;