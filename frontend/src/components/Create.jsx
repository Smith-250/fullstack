import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function Create() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  // Create Student
  const HandleClick = async (e) => {
    e.preventDefault();

    // Validation
    if (!values.name || !values.email || !values.password) {
      toast.error("All fields are required");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:4000/insert",
        values
      );

      console.log(res.data);

      toast.success("Student Created Successfully");

      // Clear form
      setValues({
        name: "",
        email: "",
        password: "",
      });

      // Redirect
      navigate("/home");

    } catch (err) {
      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Failed to create student"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-6 text-white flex justify-between items-center">
          <h2 className="text-2xl font-semibold">
            New Student
          </h2>

          <Link
            to="/home"
            className="text-sm bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-all border border-white/20"
          >
            ← Back
          </Link>
        </div>

        {/* Form */}
        <div className="p-8">
          <form
            onSubmit={HandleClick}
            className="space-y-6"
          >

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">
                Full Name
              </label>

              <input
                type="text"
                value={values.name}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                placeholder="Enter full name"
                onChange={(e) =>
                  setValues({
                    ...values,
                    name: e.target.value,
                  })
                }
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={values.email}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                placeholder="Enter email"
                onChange={(e) =>
                  setValues({
                    ...values,
                    email: e.target.value,
                  })
                }
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">
                Password
              </label>

              <input
                type="password"
                value={values.password}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                placeholder="••••••••"
                onChange={(e) =>
                  setValues({
                    ...values,
                    password: e.target.value,
                  })
                }
                required
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-blue-200 transition-all duration-300 transform active:scale-[0.98]"
            >
              Save Student Record
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Create;