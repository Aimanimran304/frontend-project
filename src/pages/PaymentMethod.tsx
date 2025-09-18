import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const PaymentMethod: React.FC = () => {
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [user, setUser] = useState("");
  const [category, setCategory] = useState("");

  const handleActivate = () => {
    if (!paymentMethod || !user || !category) {
      alert("⚠️ Please select payment method, user, and category.");
      return;
    }

    // ✅ LocalStorage main save karenge (simulate backend update)
    const purchased = JSON.parse(localStorage.getItem("purchasedCategories") || "[]");
    purchased.push({ name: category, progress: 0 });
    localStorage.setItem("purchasedCategories", JSON.stringify(purchased));

    alert(`✅ Payment Activated for ${category}!`);
    navigate("/categories");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* ✅ Admin Navbar */}
      <header className="bg-gray-100 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo / Title */}
            <div className="flex items-center gap-2 text-[#181811]">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
                <path
                  d="M24 45.8C19.7 45.8 15.5 44.5 11.9 42.1C8.3 39.7 5.5 36.3 3.9 32.3C2.2 28.4 1.8 24 2.6 19.7C3.5 15.5 5.5 11.6 8.6 8.6C11.6 5.5 15.5 3.5 19.7 2.6C24 1.8 28.4 2.2 32.3 3.9C36.3 5.5 39.7 8.3 42.1 11.9C44.5 15.5 45.8 19.7 45.8 24H24V45.8Z"
                  fill="currentColor"
                />
              </svg>
              <h2 className="text-lg font-bold">FlashCards</h2>
            </div>

            {/* Navbar Links */}
            <nav className="flex gap-6">
              <Link to="/admindashboard" className="text-gray-700 hover:text-yellow-600 transition">
                AdminDashboard
              </Link>
              <Link to="/categories" className="text-gray-700 hover:text-yellow-600 transition">
                Categories
              </Link>
              <Link to="/users" className="text-gray-700 hover:text-yellow-600 transition">
                Users
              </Link>
              <Link to="/payment-method" className="text-yellow-600 font-semibold">
                Payment Method
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* ✅ Page Content */}
      <div className="px-6 md:px-40 flex flex-1 justify-center py-5 bg-white">
        <div className="flex flex-col w-full max-w-[512px] py-5 bg-gray-50 rounded-xl shadow-md">
          <div className="flex justify-between p-4">
            <p className="text-gray-900 text-[28px] font-bold leading-tight">
              Manual Payment Activation
            </p>
          </div>

          {/* Payment Method */}
          <div className="flex flex-wrap gap-4 px-4 py-3">
            <label className="flex flex-col flex-1">
              <p className="text-gray-800 text-base font-medium pb-2">Payment Method</p>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="form-input w-full rounded-lg text-gray-800 border border-gray-300 bg-white h-14 p-3 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
              >
                <option value="">Select Payment Method</option>
                <option value="PayPal">PayPal</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </label>
          </div>

          {/* Transaction ID */}
          <div className="flex flex-wrap gap-4 px-4 py-3">
            <label className="flex flex-col flex-1">
              <p className="text-gray-800 text-base font-medium pb-2">
                Transaction ID (Optional)
              </p>
              <input
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                type="text"
                placeholder="Enter Transaction ID"
                className="form-input w-full rounded-lg text-gray-800 border border-gray-300 bg-white h-14 p-3 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
              />
            </label>
          </div>

          {/* User */}
          <div className="flex flex-wrap gap-4 px-4 py-3">
            <label className="flex flex-col flex-1">
              <p className="text-gray-800 text-base font-medium pb-2">User</p>
              <select
                value={user}
                onChange={(e) => setUser(e.target.value)}
                className="form-input w-full rounded-lg text-gray-800 border border-gray-300 bg-white h-14 p-3 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
              >
                <option value="">Select User</option>
                <option value="Ethan Harper">Ethan Harper</option>
                <option value="Olivia Bennett">Olivia Bennett</option>
              </select>
            </label>
          </div>

          {/* Category */}
          <div className="flex flex-wrap gap-4 px-4 py-3">
            <label className="flex flex-col flex-1">
              <p className="text-gray-800 text-base font-medium pb-2">Category</p>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="form-input w-full rounded-lg text-gray-800 border border-gray-300 bg-white h-14 p-3 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
              >
                <option value="">Select Category</option>
                <option value="Vocabulary">Vocabulary</option>
                <option value="Grammar">Grammar</option>
                <option value="Adjectives">Adjectives</option>
                <option value="Adverbs">Adverbs</option>
              </select>
            </label>
          </div>

          {/* Button */}
          <div className="flex px-4 py-3 justify-end">
            <button
              onClick={handleActivate}
              className="min-w-[120px] h-10 px-4 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white font-bold transition"
            >
              Activate Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethod;
