// StockOut.jsx

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function StockOut() {

  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");

  const HandleSubmit = (e) => {

    e.preventDefault();

    toast.success("Stock Removed Successfully");

    setProduct("");
    setQuantity("");

  };

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <div className="w-72 bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col justify-between">

        <div>

          {/* Logo */}
          <div className="p-6 border-b border-gray-700">

            <h1 className="text-3xl font-bold text-center">
              Dashboard
            </h1>

            <p className="text-center text-gray-400 mt-2">
              Stock Management
            </p>

          </div>

          {/* Menu */}
          <div className="p-5 space-y-4">

            <Link
              to="/home"
              className="block bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl transition duration-300"
            >
              🏠 Home
            </Link>

            <Link
              to="/create"
              className="block bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl transition duration-300"
            >
              ➕ Add Student
            </Link>

            <Link
              to="/stockin"
              className="block bg-yellow-500 hover:bg-yellow-600 px-5 py-3 rounded-xl transition duration-300"
            >
              📥 Stock In
            </Link>

            <Link
              to="/stockout"
              className="block bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-xl transition duration-300"
            >
              📤 Stock Out
            </Link>

          </div>

        </div>

        {/* Footer */}
        <div className="p-5 border-t border-gray-700 text-center text-sm text-gray-400">
          © 2026 Stock System
        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1 flex justify-center items-center p-10">

        <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl p-10">

          {/* Header */}
          <div className="text-center mb-10">

            <h1 className="text-5xl font-bold text-purple-600">
              📤 Stock Out
            </h1>

            <p className="text-gray-500 mt-3">
              Remove stock from the system
            </p>

          </div>

          {/* Form */}
          <form onSubmit={HandleSubmit} className="space-y-6">

            {/* Product Name */}
            <div>

              <label className="block mb-2 font-semibold text-gray-700">
                Product Name
              </label>

              <input
                type="text"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                placeholder="Enter Product Name"
                className="w-full border border-gray-300 px-5 py-4 rounded-2xl outline-none focus:ring-2 focus:ring-purple-500"
                required
              />

            </div>

            {/* Quantity */}
            <div>

              <label className="block mb-2 font-semibold text-gray-700">
                Quantity
              </label>

              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="Enter Quantity"
                className="w-full border border-gray-300 px-5 py-4 rounded-2xl outline-none focus:ring-2 focus:ring-purple-500"
                required
              />

            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-2xl text-lg font-bold transition duration-300 shadow-lg"
            >
              Remove Stock
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default StockOut;