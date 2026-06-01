// Home.jsx

import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Home() {
  const [data, setData] = useState([]);
  const [deletedStudents, setDeletedStudents] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // Fetch Students
  useEffect(() => {
    axios
      .get("http://localhost:4000/select")
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
        toast.error("Failed to fetch students");
      });
  }, []);

  // Delete Student
  const HandleDelete = (student) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${student.name}?`
    );

    if (!confirmDelete) return;

    axios
      .delete(`http://localhost:4000/delete/${student.id}`)
      .then(() => {
        // Remove from table
        setData((prevData) =>
          prevData.filter((item) => item.id !== student.id)
        );

        // Add to deleted history
        setDeletedStudents((prevDeleted) => [
          ...prevDeleted,
          student,
        ]);

        toast.success("Student Deleted Successfully");
      })
      .catch((err) => {
        console.log(err);
        toast.error("Delete Failed");
      });
  };

  // Logout
  const HandleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    localStorage.clear();

    toast.success("Logout Successfully");

    navigate("/");
  };

  // Search Filter
  const filteredStudents = data.filter((student) =>
    student.name
      ?.toLowerCase()
      .includes(search.toLowerCase()) ||
    student.email
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <div className="w-72 bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col justify-between shadow-2xl">
        <div>
          {/* Logo */}
          <div className="p-6 border-b border-gray-700">
            <h1 className="text-3xl font-bold text-center tracking-wide">
              Dashboard
            </h1>

            <p className="text-gray-400 text-center mt-2 text-sm">
              Student Management
            </p>
          </div>

          {/* Menu */}
          <div className="p-5 space-y-4">
            <Link
              to="/home"
              className="block bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl transition duration-300 font-semibold shadow-md"
            >
              🏠 Home
            </Link>

            <Link
              to="/create"
              className="block bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl transition duration-300 font-semibold shadow-md"
            >
              ➕ Add Student
            </Link>

            <Link
              to="/stockin"
              className="block bg-yellow-500 hover:bg-yellow-600 px-5 py-3 rounded-xl transition duration-300 font-semibold shadow-md"
            >
              📥 Stock In
            </Link>

            <Link
              to="/stockout"
              className="block bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-xl transition duration-300 font-semibold shadow-md"
            >
              📤 Stock Out
            </Link>

            <button
              onClick={HandleLogout}
              className="w-full bg-red-600 hover:bg-red-700 px-5 py-3 rounded-xl transition duration-300 font-semibold shadow-md"
            >
              🚪 Logout
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-gray-700 text-center text-gray-400 text-sm">
          © 2026 Student System
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-auto">
        {/* Navbar */}
        <div className="bg-white rounded-3xl shadow-lg p-6 flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">
              Welcome Admin 👋
            </h1>

            <p className="text-gray-500 mt-2">
              Manage all students easily and quickly
            </p>
          </div>

          <Link
            to="/create"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg transition"
          >
            + Add Student
          </Link>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Students */}
          <div className="bg-white rounded-3xl shadow-lg p-6 border-l-8 border-blue-500">
            <h2 className="text-gray-500 text-lg">
              Total Students
            </h2>

            <h1 className="text-5xl font-bold text-blue-600 mt-4">
              {data.length}
            </h1>
          </div>

          {/* Active Students */}
          <div className="bg-white rounded-3xl shadow-lg p-6 border-l-8 border-green-500">
            <h2 className="text-gray-500 text-lg">
              Active Students
            </h2>

            <h1 className="text-5xl font-bold text-green-600 mt-4">
              {data.length}
            </h1>
          </div>

          {/* Deleted Students */}
          <div className="bg-white rounded-3xl shadow-lg p-6 border-l-8 border-red-500">
            <h2 className="text-gray-500 text-lg">
              Deleted Students
            </h2>

            <h1 className="text-5xl font-bold text-red-600 mt-4">
              {deletedStudents.length}
            </h1>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-6 border-b">
            <h2 className="text-3xl font-bold text-gray-800">
              Students List
            </h2>

            <input
              type="text"
              placeholder="Search student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 px-5 py-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-80"
            />
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">ID</th>
                  <th className="px-6 py-4 text-left">Name</th>
                  <th className="px-6 py-4 text-left">Email</th>
                  <th className="px-6 py-4 text-left">Password</th>
                  <th className="px-6 py-4 text-center">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b hover:bg-gray-100 transition duration-200"
                  >
                    <td className="px-6 py-4">
                      {student.id}
                    </td>

                    <td className="px-6 py-4 font-semibold">
                      {student.name}
                    </td>

                    <td className="px-6 py-4">
                      {student.email}
                    </td>

                    <td className="px-6 py-4">
                      {student.password}
                    </td>

                    <td className="px-6 py-4 flex justify-center gap-3">
                      <Link
                        to={`/update/${student.id}`}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
                      >
                        Update
                      </Link>

                      <button
                        onClick={() => HandleDelete(student)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center py-10 text-gray-500 text-lg"
                    >
                      No Students Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Deleted Students History */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-3xl font-bold text-red-600">
              Deleted Students History
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-red-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">ID</th>
                  <th className="px-6 py-4 text-left">Name</th>
                  <th className="px-6 py-4 text-left">Email</th>
                </tr>
              </thead>

              <tbody>
                {deletedStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b bg-red-50 hover:bg-red-100 transition"
                  >
                    <td className="px-6 py-4">
                      {student.id}
                    </td>

                    <td className="px-6 py-4">
                      {student.name}
                    </td>

                    <td className="px-6 py-4">
                      {student.email}
                    </td>
                  </tr>
                ))}

                {deletedStudents.length === 0 && (
                  <tr>
                    <td
                      colSpan="3"
                      className="text-center py-8 text-gray-500"
                    >
                      No Deleted Students
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;