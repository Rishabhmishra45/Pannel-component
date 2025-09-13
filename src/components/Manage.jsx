import React, { useState } from "react";

// Dummy data for already admitted students
const admittedStudents = [
  {
    id: 1,
    name: "Arjun Verma",
    course: "B.Tech CSE",
    year: "2nd Year",
    email: "arjun@example.com",
    photo: "https://via.placeholder.com/80",
  },
  {
    id: 2,
    name: "Sneha Gupta",
    course: "MBA",
    year: "1st Year",
    email: "sneha@example.com",
    photo: "https://via.placeholder.com/80",
  },
  {
    id: 3,
    name: "Ravi Kumar",
    course: "B.Com",
    year: "3rd Year",
    email: "ravi@example.com",
    photo: "https://via.placeholder.com/80",
  },
];

const Manage = () => {
  const [search, setSearch] = useState("");

  // Filter students based on search text
  const filteredStudents = admittedStudents.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Navbar */}
      <div className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-800">Manage Students</h1>
        <input
          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
        />
      </div>

      {/* Student List */}
      <div className="p-6 space-y-4 overflow-y-auto">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <div
              key={student.id}
              className="bg-white p-4 rounded-xl shadow flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={student.photo}
                  alt={student.name}
                  className="w-14 h-14 rounded-full border"
                />
                <div>
                  <h2 className="text-lg font-semibold">{student.name}</h2>
                  <p className="text-sm text-gray-600">
                    {student.course} • {student.year}
                  </p>
                  <p className="text-sm text-gray-500">{student.email}</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                View Profile
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No students found</p>
        )}
      </div>
    </div>
  );
};

export default Manage;
