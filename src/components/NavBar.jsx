import React, { useState } from "react";
import SidePannel from "./SidePannel.jsx";
import Manage from "./Manage.jsx";

const NavBar = () => {
  const [activePage, setActivePage] = useState("applications");

  return (
    <div className="flex flex-col h-screen">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white px-6 py-3 flex items-center justify-between shadow">
        <h1 className="text-xl font-bold">Admin Panel</h1>
        <div className="flex gap-4">
          <button
            onClick={() => setActivePage("applications")}
            className={`px-4 py-2 rounded-lg transition ${
              activePage === "applications"
                ? "bg-white text-blue-600 font-semibold"
                : "hover:bg-blue-500"
            }`}
          >
            Student Applications
          </button>
          <button
            onClick={() => setActivePage("manage")}
            className={`px-4 py-2 rounded-lg transition ${
              activePage === "manage"
                ? "bg-white text-blue-600 font-semibold"
                : "hover:bg-blue-500"
            }`}
          >
            Manage Students
          </button>
        </div>
      </nav>

      {/* Page Content */}
      <div className="flex-1 overflow-y-auto bg-gray-100">
        {activePage === "applications" && <SidePannel />}
        {activePage === "manage" && <Manage />}
      </div>
    </div>
  );
};

export default NavBar;
