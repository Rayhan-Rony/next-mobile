import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import SocialLogin from "./socialLogin";

export default function LoginForm() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = form.email;
    const password = form.password;
    try {
      const response = await signIn("credentials", {
        email,
        password,
        // callbackUrl: "/",
        redirect: false,
      });
      if (response.ok) {
        router.push("/allProducts");
        form.reset();
      } else {
        alert("Authentication Failed");
      }
    } catch (error) {
      console.log(error);
      //   alert("Authentication Failed");
    }
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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
        Login
      </button>
      <SocialLogin></SocialLogin>
    </form>
  );
}
