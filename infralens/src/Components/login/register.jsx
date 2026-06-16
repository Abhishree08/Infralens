import React, { useState } from "react";
import axios from "axios";
import { Eye, EyeOff, User, Mail, Lock, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    city: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/api/auth/register",
        formData,
        {
          withCredentials: true,
        }
      );

      alert(res.data.message);

      navigate("/login");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Join InfraLens
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Username */}
          <div>
            <label className="block mb-2 text-sm font-medium">
              Username
            </label>

            <div className="flex items-center border rounded-lg px-3">
              <User size={18} />
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter username"
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium">
              Email
            </label>

            <div className="flex items-center border rounded-lg px-3">
              <Mail size={18} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* City */}
          <div>
            <label className="block mb-2 text-sm font-medium">
              City
            </label>

            <div className="flex items-center border rounded-lg px-3">
              <MapPin size={18} />

              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full p-3 outline-none bg-transparent"
                required
              >
                <option value="">
                  Select City
                </option>

                <option value="Jaipur">
                  Jaipur
                </option>

                <option value="Delhi">
                  Delhi
                </option>

                <option value="Mumbai">
                  Mumbai
                </option>

                <option value="Bangalore">
                  Bangalore
                </option>

                <option value="Pune">
                  Pune
                </option>
              </select>
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-medium">
              Password
            </label>

            <div className="flex items-center border rounded-lg px-3">
              <Lock size={18} />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full p-3 outline-none"
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          <button
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            {loading
              ? "Creating Account..."
              : "Register"}
          </button>
        </form>

        <p className="text-center mt-6 text-sm">
          Already have an account?

          <span
            onClick={() =>
              navigate("/login")
            }
            className="text-blue-600 cursor-pointer ml-1 font-medium"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;