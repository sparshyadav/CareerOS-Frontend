import PasswordInput from "./PasswordInput";
import GoogleButton from "./GoogleButton";
import { useState } from "react";
import { loginUser } from "../api/auth.api";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/authSlice.js";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500";

const labelClass = "mb-2 block text-sm font-semibold text-slate-900";

function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev, [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      if (!formData.email || !formData.password) {
        setError("Please fill all the fields.");
        return;
      }

      const response = await loginUser(formData);
      const user = response.data?.data ?? response.data;
      dispatch(setUser(user));
    }
    catch (error) {
      setError(error.response?.data?.message || "Something went wrong.");
    }
    finally {
      setLoading(false);
      navigate("/");
    }
  }

  return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">Welcome back</h2>
      <p className="mt-2 text-sm text-slate-500">
        Sign in to pick up where you left off.
      </p>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="alex@company.com"
            className={inputClass}
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="password" className={labelClass + " mb-0"}>
              Password
            </label>
            <a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">
              Forgot password?
            </a>
          </div>
          <PasswordInput value={formData.password} onChange={handleChange} />
        </div>

        {error && (
          <p className="text-sm text-red-500">
            {error}
          </p>
        )}
        <button
          disabled={loading}
          type="submit"
          className="w-full rounded-lg bg-[#0b1120] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0b1120]/90"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      {/* Divider */}
      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Or continue with
        </span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <GoogleButton label="Sign in with Google" />

      <p className="mt-6 text-center text-sm text-slate-500">
        Don't have an account?{" "}
        <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-700">
          Sign up here
        </Link>
      </p>
    </div>
  );
}

export default LoginForm;
