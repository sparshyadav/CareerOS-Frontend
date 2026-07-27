import PasswordInput from "./PasswordInput";
import GoogleButton from "./GoogleButton";
import { useState } from "react";
import { registerUser } from "../api/auth.api";
import {useNavigate} from "react-router-dom";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500";

const labelClass = "mb-2 block text-sm font-semibold text-slate-900";

function RegisterForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

    const navigate = useNavigate();


  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev, [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (!formData.email || !formData.password) {
        console.log("HI");
        console.log("FormData: ", formData);
        setError("Please fill all the fields.");
        return;
      }

      const response = await registerUser(formData);
      navigate("/login");
      return response.data;
    }
    catch (error) {
      setError(error.response?.data?.message || "Something went wrong.");
    }
    finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">Create an account</h2>
      <p className="mt-2 text-sm text-slate-500">
        Start tracking your applications professionally today.
      </p>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Alex Rivera"
            className={inputClass}
            value={formData.fullName}
            onChange={handleChange}
          />
        </div>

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
          <label htmlFor="password" className={labelClass}>
            Password
          </label>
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
          {loading? "Signing Up..." : "Get started"}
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

      <GoogleButton label="Sign up with Google" />

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-700">
          Sign in here
        </a>
      </p>
    </div>
  );
}

export default RegisterForm;
