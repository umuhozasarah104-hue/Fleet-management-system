// ==========================================
// src/components/Login.js
// ==========================================

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/login", formData);

      if (res.data.success) {
        alert("Login successful");
        navigate("/dashboard");
      } else {
        alert("Invalid credentials");
      }

    } catch (error) {
      console.log(error);
      alert("Login error");
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form onSubmit={handleLogin} className="bg-white p-8 rounded shadow-md w-80">

        <h2 className="text-2xl font-bold text-center mb-6 text-blue-700">
          Login
        </h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          className="w-full border p-2 mb-3 rounded"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border p-2 mb-4 rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Login
        </button>

        <p className="text-sm text-center mt-4">
          Don't have an account?
          <span
            className="text-blue-600 cursor-pointer"
            onClick={() => navigate("/register")}
          >
            {" "}Create Account
          </span>
        </p>

      </form>

    </div>
  );
}

export default Login;