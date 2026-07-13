// GoogleButton — Google OAuth sign-in button (UI only).

import { FcGoogle } from "react-icons/fc";

function GoogleButton({ label = "Sign up with Google" }) {
  return (
    <button
      type="button"
      className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
    >
      <FcGoogle className="h-5 w-5" aria-hidden="true" />
      {label}
    </button>
  );
}

export default GoogleButton;
