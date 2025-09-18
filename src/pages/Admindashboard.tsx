// src/pages/Dashboard.tsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Home, Users, CreditCard, Settings } from "lucide-react";

interface User {
  name: string;
  email: string;
  categories: string[];
}

const Admindashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([
    { name: "Ethan Harper", email: "ethan.harper@email.com", categories: ["Grammar", "Adverbs"] },
    { name: "Olivia Bennett", email: "olivia.bennett@email.com", categories: ["Adjectives", "Prepositions"] },
    { name: "Noah Carter", email: "noah.carter@email.com", categories: ["Pronoun", " Adjectives"] },
  ]);

  const [formData, setFormData] = useState({ name: "", email: "", categories: [] as string[] });
  const [availableCategories] = useState([
    "Verbs",
    "Nouns",
    "Adjectives",
    "Preposition",
    "Pronoun",
    "Vocabulary",
    "Adverbs",
    "Grammar",
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      alert("Please enter both name and email.");
      return;
    }

    setUsers([...users, formData]);
    setFormData({ name: "", email: "", categories: [] });
  };

  const handleCategoryChange = (category: string) => {
    setFormData((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  };

  return (
    <div className="flex min-h-screen flex-col bg-white" style={{ fontFamily: "Inter, Noto Sans, sans-serif" }}>
      <div className="flex h-full grow flex-row">
        {/* Sidebar */}
        <aside className="flex w-64 flex-col bg-white p-4 border-r border-gray-200">
          <div className="w-64 min-h-screen bg-white shadow-lg p-4 flex flex-col gap-4">
            <Link
              to="/dashboard"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-yellow-100 transition"
            >
              <Home className="w-5 h-5 text-yellow-700" /> 
              <span className="text-gray-800 font-medium">Dashboard</span>
            </Link>

            <Link
              to="/categories"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-yellow-100 transition"
            >
              <Users className="w-5 h-5 text-yellow-700" /> 
              <span className="text-gray-800 font-medium">Categories</span>
            </Link>

            {/* ✅ Updated Payment link to go to Payment Method page */}
            <Link
              to="/payment-method"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-yellow-100 transition"
            >
              <CreditCard className="w-5 h-5 text-yellow-700" /> 
              <span className="text-gray-800 font-medium">Payment</span>
            </Link>

            <button className="flex items-center gap-3 p-3 rounded-xl hover:bg-yellow-100 transition">
              <Settings className="w-5 h-5 text-yellow-700" /> 
              <span className="text-gray-800 font-medium">Settings</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-gray-50 p-8">
          {/* Header */}
          <header className="flex items-center justify-between pb-6 border-b border-gray-200">
            <h2 className="text-3xl font-bold text-gray-800">User Management</h2>
          </header>

          {/* All Users Table */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">All Users</h3>
            <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
              <table className="w-full text-left text-sm text-gray-500">
                <thead className="bg-gray-50 text-xs uppercase text-gray-700">
                  <tr>
                    <th className="px-6 py-3">User</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Categories Unlocked</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, index) => (
                    <tr key={index} className="border-b bg-white hover:bg-gray-50">
                      <th className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">{user.name}</th>
                      <td className="px-6 py-4">{user.email}</td>
                      <td className="px-6 py-4">{user.categories.join(", ") || "No categories yet"}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="font-medium text-[#FFD60A] hover:underline">Manage</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add User Form */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Add New User</h3>
            <form onSubmit={handleSubmit} className="max-w-lg space-y-6 rounded-lg border border-gray-200 bg-white p-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter user's name"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter user's email"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 sm:text-sm"
                />
              </div>

              {/* Multi-select Categories */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Categories</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {availableCategories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleCategoryChange(category)}
                      className={`px-3 py-1 rounded-full text-sm border ${
                        formData.categories.includes(category)
                          ? "bg-[#FFD60A] text-gray-900 border-yellow-400"
                          : "bg-gray-100 text-gray-600 border-gray-300"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center rounded-md bg-[#FFD60A] px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm hover:bg-yellow-400"
              >
                Add User
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Admindashboard;
