// RegisterForm — registration form (UI only).

import PasswordInput from "./PasswordInput";
import GoogleButton from "./GoogleButton";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500";

const labelClass = "mb-2 block text-sm font-semibold text-slate-900";

function RegisterForm() {
  return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">Create an account</h2>
      <p className="mt-2 text-sm text-slate-500">
        Start tracking your applications professionally today.
      </p>

      <form className="mt-8 space-y-5">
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
          />
        </div>

        <div>
          <label htmlFor="password" className={labelClass}>
            Password
          </label>
          <PasswordInput />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-[#0b1120] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0b1120]/90"
        >
          Get started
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
