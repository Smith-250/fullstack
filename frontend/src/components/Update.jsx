import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function Update() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Fetch Student
  useEffect(() => {

    axios
      .get(`http://localhost:4000/select/${id}`)
      .then((res) => {

        setValues({
          name: res.data.name,
          email: res.data.email,
          password: res.data.password,
        });

       
      })
      .catch((err) => {
        console.log(err);
      });

  }, [id]);

  // Handle Update
  const HandleUpdate = (e) => {

    e.preventDefault();

    axios
      .put(`http://localhost:4000/update/${id}`, values)
      .then((res) => {

        toast.success(res.data.Message);

        navigate("/home");

      })
      .catch((err) => {

        console.log(err);

        toast.error("Update Failed");

      });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 flex justify-between items-center">

          <h1 className="text-3xl font-bold text-white">
            Update Student
          </h1>

          <Link
            to="/home"
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Back
          </Link>

        </div>

        {/* Form */}
        <div className="p-8">

          <form
            onSubmit={HandleUpdate}
            className="space-y-5"
          >

            {/* Name */}
            <div>

              <label className="block mb-2 font-semibold text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                value={values.name}
                onChange={(e) =>
                  setValues({
                    ...values,
                    name: e.target.value,
                  })
                }
                placeholder="Enter Name"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

            </div>

            {/* Email */}
            <div>

              <label className="block mb-2 font-semibold text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                value={values.email}
                onChange={(e) =>
                  setValues({
                    ...values,
                    email: e.target.value,
                  })
                }
                placeholder="Enter Email"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

            </div>

            {/* Password */}
            <div>

              <label className="block mb-2 font-semibold text-gray-700">
                Password
              </label>

              <input
                type="text"
                value={values.password}
                onChange={(e) =>
                  setValues({
                    ...values,
                    password: e.target.value,
                  })
                }
                placeholder="Enter Password"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition duration-300"
            >
              Update Student
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default Update;