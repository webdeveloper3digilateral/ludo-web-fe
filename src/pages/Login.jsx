import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const BASE_URL = import.meta.env.VITE_API_URL || "https://qrqvsrcm-4500.inc1.devtunnels.ms";

function Login() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setMessage("Please enter both username and password");
      return;
    }
    try {
      const { data, status } = await axios.post(
        `${BASE_URL}/api/auth/login`,
        { userId: username, password }
      );

      // axios throws on non-2xx, so this check isn't needed, but harmless:
      if (status !== 200) throw new Error("Login failed");

      const { token, user, currentBoard } = data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("currentBoard", JSON.stringify(currentBoard));

      toast.success("Login successful!", { id: "loginSuccess" });
      setMessage("Login successful");
      navigate("/play");
    } catch (error) {
      toast.error("Login failed", { id: "loginError" });
      console.error("Login error:", error);
      setMessage("Invalid username or password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-r from-blue-500 to-indigo-600">
      <div className="bg-slate-200 p-8 rounded-2xl shadow-xl w-80 sm:w-96">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Login
        </h2>
        {message && (
          <p
            className={`text-center mb-4 ${
              message.includes("successful")
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Enter Username"
              className="w-full p-2 border rounded-lg"
              onChange={(e)=>setusername(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <input
              type="password"
              placeholder="Enter Password"
              className="w-full p-2 border rounded-lg"
              onChange={(e)=>setpassword(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
 
export default Login;