import { useState } from "react";
import api from "../services/api";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post(
        "/signup",
        formData
      );

      alert(response.data.message);
    } catch (error) {
      alert(
        error.response?.data?.detail ||
        "Signup failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">

      <form
        onSubmit={handleSubmit}
        className="w-96 p-6 border rounded-lg shadow"
      >

        <h1 className="text-2xl font-bold mb-4">
          Signup
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          className="w-full border p-2 mb-3"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border p-2 mb-3"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border p-2 mb-3"
          onChange={handleChange}
        />

        <select
          name="role"
          className="w-full border p-2 mb-3"
          onChange={handleChange}
        >
          <option value="student">
            Student
          </option>

          <option value="teacher">
            Teacher
          </option>
        </select>

        <button
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Signup
        </button>

      </form>

    </div>
  );
}

export default Signup;