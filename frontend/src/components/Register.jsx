import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

function Register() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: ''
  });
  const navigate = useNavigate();

  const HandleClick = (e) => {
    e.preventDefault();
    axios.post("http://localhost:4000/register", values)
      .then(res => {
        toast.success(res.data.Message);
        navigate('/');
      })
      .catch(err => toast.error(err.response.data.Error));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 to-blue-600 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">Register</h2>

        <form onSubmit={HandleClick} className="space-y-4">
          {/* Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="Enter your name"
              onChange={e => setValues({ ...values, name: e.target.value })}
              required
            />
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="name@example.com"
              onChange={e => setValues({ ...values, email: e.target.value })}
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="••••••••"
              onChange={e => setValues({ ...values, password: e.target.value })}
              required
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition duration-300 shadow-md"
          >
            Register
          </button>

          <div className="text-center text-sm text-gray-600 mt-4">
            Already have an account? <Link to="/" className="text-blue-600 font-semibold hover:underline">Login here</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;