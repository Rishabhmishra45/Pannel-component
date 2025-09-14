import React, { useState, useRef, useEffect } from "react";
import defaultImage from "../assets/user.jpg";

export default function UserCard({ user, availableRoles, onApplyRoles, onView }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(user.roles || []);
  const dropdownRef = useRef(null);

  // close dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const toggleRole = (role) => {
    setSelected((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const applyRoles = () => {
    onApplyRoles(user.id, selected);
    setOpen(false);
  };

  // role badge color generator
  const getRoleColor = (role) => {
    const colors = {
      Student: "bg-blue-100 text-blue-700",
      Teacher: "bg-green-100 text-green-700",
      Admin: "bg-red-100 text-red-700",
      Moderator: "bg-purple-100 text-purple-700",
      Alumni: "bg-yellow-100 text-yellow-700",
    };
    return colors[role] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="bg-white shadow-lg hover:shadow-xl transition rounded-xl p-6 w-full">
      {/* Top Section */}
      <div className="flex items-center gap-6 border-b pb-4">
        <img
          src={user.photo || defaultImage}
          alt={user.name}
          className="w-24 h-24 rounded-full object-cover ring-4 ring-blue-500"
        />
        <div className="flex-1">
          <h3 className="text-2xl font-semibold text-gray-800">{user.name}</h3>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
        <button
          onClick={() => onView(user)}
          className="px-6 py-2 text-sm bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:opacity-90 transition"
        >
          View
        </button>
      </div>

      {/* Current roles */}
      <div className="mt-4">
        <span className="text-sm text-gray-500 font-medium">Current Roles:</span>
        <div className="flex flex-wrap gap-2 mt-2">
          {user.roles.length > 0 ? (
            user.roles.map((r) => (
              <span
                key={r}
                className={`text-xs px-3 py-1 rounded-full font-medium ${getRoleColor(
                  r
                )}`}
              >
                {r}
              </span>
            ))
          ) : (
            <span className="text-sm text-gray-400">No roles</span>
          )}
        </div>
      </div>

      {/* Dropdown */}
      <div className="relative mt-6" ref={dropdownRef}>
        <button
          onClick={() => setOpen((v) => !v)}
          className="px-4 py-2 border rounded-md w-full text-sm flex justify-between items-center hover:bg-gray-50 transition"
        >
          Update Roles
          <svg
            className={`w-5 h-5 transform transition-transform ${open ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {open && (
          <div className="absolute mt-2 w-full bg-white border rounded-lg shadow-lg z-50 p-4 animate-fadeIn">
            <div className="max-h-40 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
              {availableRoles.map((role) => (
                <label
                  key={role}
                  className="flex items-center gap-3 cursor-pointer p-2 hover:bg-gray-50 rounded"
                >
                  <input
                    type="checkbox"
                    checked={selected.includes(role)}
                    onChange={() => toggleRole(role)}
                    className="w-5 h-5 text-blue-600"
                  />
                  <span className="text-sm">{role}</span>
                </label>
              ))}
            </div>
            <div className="mt-4 flex justify-end gap-3">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 text-sm border rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={applyRoles}
                disabled={selected.length === 0}
                className={`px-4 py-2 text-sm rounded-md text-white transition ${selected.length === 0
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700"
                  }`}
              >
                Apply
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
