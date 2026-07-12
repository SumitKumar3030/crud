"use client";

import { useState, useEffect } from "react";
import {useMemo} from "react";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  const data = [5, 3, 8, 1, 2]; // Example data for useMemo

  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  const calculation = useMemo(()=>{
    return data.sort();
    console.log("Calculating something expensive...");
  }, [data]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/users`);
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${API_URL}/api/users/${editId}`, formData);
      } else {
        await axios.post(`${API_URL}/api/users`, formData);
      }

      setFormData({
        name: "",
        email: "",
        age: "",
      });

      setEditId(null);
      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/users/${id}`);
      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (user) => {
    setFormData({
      name: user.name,
      email: user.email,
      age: user.age,
    });

    setEditId(user._id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-slate-100 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
        
        {/* Left Side: Form Panel */}
        <div className="md:col-span-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl sticky top-8">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
            {editId ? "Update Profile" : "Create User"}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-purple-300 uppercase tracking-wider mb-1.5">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="w-full bg-slate-950/50 border border-white/10 focus:border-purple-500 rounded-xl px-4 py-2.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-purple-300 uppercase tracking-wider mb-1.5">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                className="w-full bg-slate-950/50 border border-white/10 focus:border-purple-500 rounded-xl px-4 py-2.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-purple-300 uppercase tracking-wider mb-1.5">Age</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="25"
                required
                className="w-full bg-slate-950/50 border border-white/10 focus:border-purple-500 rounded-xl px-4 py-2.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium py-2.5 px-4 rounded-xl shadow-lg shadow-purple-500/20 active:scale-[0.98] transition-all duration-150"
            >
              {editId ? "Save Changes" : "Register User"}
            </button>
            
            {editId && (
              <button
                type="button"
                onClick={() => {
                  setEditId(null);
                  setFormData({ name: "", email: "", age: "" });
                }}
                className="w-full border border-white/10 hover:bg-white/5 text-slate-400 hover:text-slate-200 font-medium py-2 px-4 rounded-xl transition-colors duration-150 text-sm"
              >
                Cancel Edit
              </button>
            )}
          </form>
        </div>

        {/* Right Side: Directory List */}
        <div className="md:col-span-3 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-2xl font-bold text-slate-100">User Directory</h2>
            <span className="bg-purple-500/10 text-purple-300 border border-purple-500/20 text-xs px-2.5 py-1 rounded-full font-medium">
              {users.length} {users.length === 1 ? 'user' : 'users'} total
            </span>
          </div>

          {users.length === 0 ? (
            <div className="text-center py-12 bg-white/5 border border-white/5 border-dashed rounded-2xl">
              <p className="text-slate-400 text-sm">No registered profiles found.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {users.map((user) => (
                <div 
                  key={user._id} 
                  className="group bg-white/5 border border-white/5 hover:border-white/10 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-slate-100 group-hover:text-purple-300 transition-colors duration-200">
                      {user.name}
                    </h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-400">
                      <span className="flex items-center gap-1">
                        <span className="text-slate-500">@</span> {user.email}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="text-slate-500">Age:</span> {user.age}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => handleEdit(user)}
                      className="bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(user._id)}
                      className="bg-red-500/10 hover:bg-red-500 border border-red-500/20 hover:border-red-500 text-red-400 hover:text-white px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}