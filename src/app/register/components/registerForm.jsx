"use client";
import { registerUser } from "@/app/actions/auth/registerUser";
import React, { useState } from "react";

export default function RegisterForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("User Registered:", form);
    const name = form.name;
    const email = form.email;
    const password = form.password;

    registerUser({ name, email, password });
  };
  return (
    // onSubmit={handleSubmit}
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label className="block text-gray-600">Full Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 mt-1 border rounded-lg focus:ring focus:ring-blue-400"
          placeholder="Enter your name"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-gray-600">Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 mt-1 border rounded-lg focus:ring focus:ring-blue-400"
          placeholder="Enter your email"
        />
      </div>

      {/* Password */}
      <div>
        <label className="block text-gray-600">Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 mt-1 border rounded-lg focus:ring focus:ring-blue-400"
          placeholder="Enter your password"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Register
      </button>
    </form>
  );
}
