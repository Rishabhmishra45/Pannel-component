import React, { useState } from 'react';
import {
  FaUser, FaBook, FaMoneyBill, FaHome,
  FaChartLine, FaBell, FaSearch, FaCog,
  FaCalendarAlt, FaClipboardList, FaGraduationCap
} from 'react-icons/fa';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [notifications, setNotifications] = useState(3); // Mock notification count

  // Mock data - in a real application, this would come from API calls
  const studentData = {
    name: "Rahul Sharma",
    id: "STU20230145",
    program: "B.Tech Computer Science",
    semester: "5th",
    attendance: 87.5,
    cgpa: 8.9,
    fees: {
      paid: 42500,
      due: 7500,
      status: "Partial"
    },
    upcomingEvents: [
      { id: 1, title: "Mid-Term Exams", date: "15 Oct 2023", course: "All Subjects" },
      { id: 2, title: "Project Submission", date: "22 Oct 2023", course: "Software Engineering" },
      { id: 3, title: "Guest Lecture", date: "28 Oct 2023", course: "Artificial Intelligence" }
    ],
    recentGrades: [
      { id: 1, course: "Data Structures", grade: "A", credits: 4 },
      { id: 2, course: "Database Systems", grade: "B+", credits: 3 },
      { id: 3, course: "Computer Networks", grade: "A-", credits: 4 }
    ]
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md">
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold text-blue-800">College ERP</h1>
          <p className="text-xs text-gray-500">Student Portal</p>
        </div>

        <div className="p-4 border-b flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <FaUser className="text-blue-600" />
          </div>
          <div>
            <h2 className="font-semibold">{studentData.name}</h2>
            <p className="text-xs text-gray-500">{studentData.id}</p>
          </div>
        </div>

        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <button
                className={`w-full flex items-center space-x-2 p-2 rounded-lg ${activeTab === 'overview' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setActiveTab('overview')}
              >
                <FaChartLine />
                <span>Overview</span>
              </button>
            </li>
            <li>
              <button
                className={`w-full flex items-center space-x-2 p-2 rounded-lg ${activeTab === 'academics' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setActiveTab('academics')}
              >
                <FaBook />
                <span>Academics</span>
              </button>
            </li>
            <li>
              <button
                className={`w-full flex items-center space-x-2 p-2 rounded-lg ${activeTab === 'fees' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setActiveTab('fees')}
              >
                <FaMoneyBill />
                <span>Fee Payment</span>
              </button>
            </li>
            <li>
              <button
                className={`w-full flex items-center space-x-2 p-2 rounded-lg ${activeTab === 'hostel' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setActiveTab('hostel')}
              >
                <FaHome />
                <span>Hostel</span>
              </button>
            </li>
            <li>
              <button
                className={`w-full flex items-center space-x-2 p-2 rounded-lg ${activeTab === 'exams' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setActiveTab('exams')}
              >
                <FaClipboardList />
                <span>Examinations</span>
              </button>
            </li>
            <li>
              <button
                className={`w-full flex items-center space-x-2 p-2 rounded-lg ${activeTab === 'calendar' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setActiveTab('calendar')}
              >
                <FaCalendarAlt />
                <span>Calendar</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm z-10">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-800">Student Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaSearch className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="relative p-2 rounded-full hover:bg-gray-100">
                <FaBell className="text-gray-600" />
                {notifications > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100">
                <FaCog className="text-gray-600" />
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Welcome Card */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-700 rounded-xl shadow-md text-white p-6 mb-6">
            <h2 className="text-2xl font-bold mb-2">Welcome back, {studentData.name}!</h2>
            <p className="mb-4">You have {studentData.upcomingEvents.length} upcoming events this month.</p>
            <button className="bg-white text-blue-600 font-semibold py-2 px-4 rounded-lg">
              View Calendar
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-md p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-gray-500">Attendance</h3>
                <div className="bg-blue-100 p-2 rounded-lg">
                  <FaUser className="text-blue-600" />
                </div>
              </div>
              <p className="text-2xl font-bold mt-2">{studentData.attendance}%</p>
              <p className="text-xs text-gray-500">Overall percentage</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-gray-500">CGPA</h3>
                <div className="bg-green-100 p-2 rounded-lg">
                  <FaGraduationCap className="text-green-600" />
                </div>
              </div>
              <p className="text-2xl font-bold mt-2">{studentData.cgpa}</p>
              <p className="text-xs text-gray-500">Current semester</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-gray-500">Fee Status</h3>
                <div className="bg-yellow-100 p-2 rounded-lg">
                  <FaMoneyBill className="text-yellow-600" />
                </div>
              </div>
              <p className="text-2xl font-bold mt-2">₹{studentData.fees.due}</p>
              <p className="text-xs text-gray-500">Amount due</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-gray-500">Program</h3>
                <div className="bg-purple-100 p-2 rounded-lg">
                  <FaBook className="text-purple-600" />
                </div>
              </div>
              <p className="text-lg font-bold mt-2">{studentData.program}</p>
              <p className="text-xs text-gray-500">Semester: {studentData.semester}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upcoming Events */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">Upcoming Events</h2>
                <button className="text-blue-600 text-sm">View all</button>
              </div>
              <div className="space-y-4">
                {studentData.upcomingEvents.map(event => (
                  <div key={event.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <FaCalendarAlt className="text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{event.title}</h3>
                      <p className="text-sm text-gray-500">{event.course}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{event.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Grades */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">Recent Grades</h2>
                <button className="text-blue-600 text-sm">View all</button>
              </div>
              <div className="space-y-4">
                {studentData.recentGrades.map(grade => (
                  <div key={grade.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-semibold">{grade.course}</h3>
                      <p className="text-sm text-gray-500">{grade.credits} Credits</p>
                    </div>
                    <span className="bg-green-100 text-green-800 font-bold py-1 px-3 rounded-full">
                      {grade.grade}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;