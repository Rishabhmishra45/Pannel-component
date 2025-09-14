// import React, { useState } from "react";
// import UserCard from "./components/UserCard.jsx";


// export default function App() {
//   const [users, setUsers] = useState([
//     { id: 1, name: "Rohit Sharma", email: "rohit@example.com", photo: "", roles: ["Student"] },
//     { id: 2, name: "Priya Singh", email: "priya@example.com", photo: "", roles: [] },
//   ]);

//   const availableRoles = ["Student", "Teacher", "Admin", "Alumni"];

//   const handleApplyRoles = (id, roles) => {
//     setUsers((prev) =>
//       prev.map((u) => (u.id === id ? { ...u, roles } : u))
//     );
//     alert(`Roles updated: ${roles.join(", ")}`);
//   };

//   const handleView = (user) => {
//     alert(`Viewing details of ${user.name}`);
//   };

//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Page Heading */}
//       <header className="bg-blue-600 text-white py-4 shadow-md">
//         <h1 className="text-center text-3xl font-bold">User Management</h1>
//       </header>

//       {/* User Cards */}
//       <div className="p-6 flex flex-col gap-6">
//         {users.map((u) => (
//           <UserCard
//             key={u.id}
//             user={u}
//             availableRoles={availableRoles}
//             onApplyRoles={handleApplyRoles}
//             onView={handleView}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }












import React from 'react'
import StudentDashboard from './components/StudentDashboard'

const App = () => {
  return (
    <div>
      <StudentDashboard />
    </div>
  )
}

export default App
