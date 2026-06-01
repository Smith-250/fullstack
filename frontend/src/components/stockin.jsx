import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function StockIn() {

  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const HandleSubmit = (e) => {

    e.preventDefault();

    toast.success("Stock Added Successfully");

    setProduct("");
    setQuantity("");
    setPrice("");

  };

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <div className="w-72 bg-gradient-to-b from-gray-900 to-gray-800 text-white">

        <div className="p-6 border-b border-gray-700">

          <h1 className="text-3xl font-bold text-center">
            Dashboard
          </h1>

        </div>

        <div className="p-5 space-y-4">

          <Link
            to="/home"
            className="block bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl transition"
          >
            🏠 Home
          </Link>

          <Link
            to="/create"
            className="block bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl transition"
          >
            ➕ Add Student
          </Link>

          <Link
            to="/stockin"
            className="block bg-yellow-500 hover:bg-yellow-600 px-5 py-3 rounded-xl transition"
          >
            📥 Stock In
          </Link>

          <Link
            to="/stockout"
            className="block bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-xl transition"
          >
            📤 Stock Out
          </Link>

        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1 flex justify-center items-center p-10">

        <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl p-10">

          <h1 className="text-4xl font-bold text-yellow-600 mb-8 text-center">
            📥 Stock In
          </h1>

          <form onSubmit={HandleSubmit} className="space-y-6">

            <div>
              <label className="block mb-2 font-semibold">
                Product Name
              </label>

              <input
                type="text"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                placeholder="Enter Product Name"
                className="w-full border border-gray-300 px-5 py-3 rounded-xl outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold">
                Quantity
              </label>

              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="Enter Quantity"
                className="w-full border border-gray-300 px-5 py-3 rounded-xl outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold">
                Price
              </label>

              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter Price"
                className="w-full border border-gray-300 px-5 py-3 rounded-xl outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-4 rounded-xl text-lg font-bold transition"
            >
              Add Stock
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default StockIn;