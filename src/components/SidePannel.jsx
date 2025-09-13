import React, { useState } from "react";
import image from "../assets/image.png";

const students = [
    {
        id: 1,
        name: "Rohit Sharma",
        DOB: "2002-05-12",
        fatherName: "Rajesh Sharma",
        motherName: "Anita Sharma",
        studentEmail: "rohit@example.com",
        parentEmail: "parentsharma@example.com",
        studentContact: "9876543210",
        parentContact: "9123456789",
        Paddress: "123, Civil Lines, Lucknow",
        Caddress: "Hostel Block A, Campus",
        ScoreOf10th: "92%",
        ScoreOf12th: "89%",
        markesheet10th: "marksheet10.pdf",
        markesheet12th: "marksheet12.pdf",
        appliedCourse: "B.Tech CSE",
        fatherOccupation: "Business",
        aadharCardNo: "1234-5678-9012",
        aadharCardFile: "aadhar.pdf",
        TC: "transfer_certificate.pdf",
        photo: image,
        signature: "signature.png",
        Hostel: true,
        Transport: false,
        status: "Pending",
    },
    {
        id: 2,
        name: "Priya Singh",
        DOB: "2001-09-20",
        fatherName: "Vijay Singh",
        motherName: "Neelam Singh",
        studentEmail: "priya@example.com",
        parentEmail: "parentpriya@example.com",
        studentContact: "9988776655",
        parentContact: "9112233445",
        Paddress: "Sector 15, Noida",
        Caddress: "Same as Permanent",
        ScoreOf10th: "88%",
        ScoreOf12th: "90%",
        markesheet10th: "priya_10.pdf",
        markesheet12th: "priya_12.pdf",
        appliedCourse: "MBA",
        fatherOccupation: "Service",
        aadharCardNo: "9876-5432-1098",
        aadharCardFile: "aadhar_priya.pdf",
        TC: "tc_priya.pdf",
        photo: "https://via.placeholder.com/80",
        signature: "signature_priya.png",
        Hostel: false,
        Transport: true,
        status: "Approved",
    },
];

const Sidebar = ({ setActiveSection }) => (
    <div className="w-64 h-screen bg-gray-800 text-white p-4 space-y-4">
        <h1 className="text-xl font-bold mb-6">Admin Panel</h1>
        <button
            onClick={() => setActiveSection("applications")}
            className="block w-full text-left px-3 py-2 rounded hover:bg-gray-700"
        >
            Student Applications
        </button>
    </div>
);

const StudentCard = ({ student }) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-200">
            {/* Header */}
            <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => setExpanded(!expanded)}
            >
                <div className="flex items-center gap-3">
                    <img
                        src={student.photo}
                        alt="Student"
                        className="w-14 h-14 rounded-full border"
                    />
                    <div>
                        <h2 className="text-lg font-semibold">{student.name}</h2>
                        <p className="text-sm text-gray-600">{student.appliedCourse}</p>
                    </div>
                </div>

                <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${student.status === "Approved"
                            ? "bg-green-200 text-green-800"
                            : student.status === "Rejected"
                                ? "bg-red-200 text-red-800"
                                : "bg-yellow-200 text-yellow-800"
                        }`}
                >
                    {student.status}
                </span>
            </div>

            {/* Expanded Details */}
            {expanded && (
                <div className="mt-4 border-t pt-4 space-y-4 text-sm text-gray-700">
                    {/* Basic Details */}
                    <div className="grid grid-cols-2 gap-4">
                        <p><strong>DOB:</strong> {student.DOB}</p>
                        <p><strong>Father's Name:</strong> {student.fatherName}</p>
                        <p><strong>Mother's Name:</strong> {student.motherName}</p>
                        <p><strong>Father Occupation:</strong> {student.fatherOccupation}</p>
                        <p><strong>Student Email:</strong> {student.studentEmail}</p>
                        <p><strong>Parent Email:</strong> {student.parentEmail}</p>
                        <p><strong>Student Contact:</strong> {student.studentContact}</p>
                        <p><strong>Parent Contact:</strong> {student.parentContact}</p>
                        <p><strong>Permanent Address:</strong> {student.Paddress}</p>
                        <p><strong>Current Address:</strong> {student.Caddress}</p>
                        <p><strong>10th Score:</strong> {student.ScoreOf10th}</p>
                        <p><strong>12th Score:</strong> {student.ScoreOf12th}</p>
                        <p><strong>Aadhar No:</strong> {student.aadharCardNo}</p>
                        <p><strong>Hostel:</strong> {student.Hostel ? "Yes" : "No"}</p>
                        <p><strong>Transport:</strong> {student.Transport ? "Yes" : "No"}</p>
                    </div>

                    {/* Documents Section */}
                    <div className="border-t pt-3">
                        <h3 className="font-semibold text-gray-800 mb-2">📂 Uploaded Documents</h3>
                        <ul className="space-y-2">
                            <li>
                                <strong>10th Marksheet:</strong>{" "}
                                <a href={student.markesheet10th} className="text-blue-600 underline">View</a>
                            </li>
                            <li>
                                <strong>12th Marksheet:</strong>{" "}
                                <a href={student.markesheet12th} className="text-blue-600 underline">View</a>
                            </li>
                            <li>
                                <strong>Aadhar Card:</strong>{" "}
                                <a href={student.aadharCardFile} className="text-blue-600 underline">View</a>
                            </li>
                            <li>
                                <strong>Transfer Certificate:</strong>{" "}
                                <a href={student.TC} className="text-blue-600 underline">View</a>
                            </li>
                            <li>
                                <strong>Photo:</strong>{" "}
                                <a href={student.photo} className="text-blue-600 underline">View</a>
                            </li>
                            <li>
                                <strong>Signature:</strong>{" "}
                                <a href={student.signature} className="text-blue-600 underline">View</a>
                            </li>
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
};

const StudentApplications = () => (
    <div className="p-6 space-y-4">
        {students.map((student) => (
            <StudentCard key={student.id} student={student} />
        ))}
    </div>
);

const SidePannel = () => {
    const [activeSection, setActiveSection] = useState(null);

    return (
        <div className="flex">
            <Sidebar setActiveSection={setActiveSection} />
            <div className="flex-1 bg-gray-100 h-screen overflow-y-auto">
                {!activeSection && (
                    <div className="flex items-center justify-center h-full text-gray-500">
                        Select a section from sidebar
                    </div>
                )}
                {activeSection === "applications" && <StudentApplications />}
            </div>
        </div>
    );
};

export default SidePannel;
