import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function LoginPage() {
  const [addressEmail, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", {
        addressEmail,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", res.data.firstName);
      navigate("/");
    } catch (err) {
      console.error("LOGIN ERROR:", err);
      console.error("RESPONSE:", err.response);
      setError(err.response?.data?.message || "Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-300 rounded-lg shadow-sm p-8 w-[320px] flex flex-col gap-4"
      >
        <h2 className="text-center text-xl font-semibold text-gray-700">
          Library Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={addressEmail}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-gray-400"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-gray-400"
        />

        {error && (
          <div className="text-sm text-red-300 text-center">{error}</div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 bg-gray-200 hover:bg-gray-300 transition border border-gray-300 rounded py-2 text-gray-700 disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
