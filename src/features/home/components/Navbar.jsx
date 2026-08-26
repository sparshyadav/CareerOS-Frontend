import { Link, useLocation, useNavigate } from "react-router-dom";
import ThemeToggle from "../../../shared/components/ThemeToggle";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { logoutUser } from "../../auth/api/auth.api";
import { clearUser } from "../../auth/redux/authSlice";

function Navbar({ user }) {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userInitial = user?.fullName?.charAt(0).toUpperCase() || "U";

  const handleLogout = async () => {
    try {
      await logoutUser();
    }
    catch (error) {
      console.log(error);
    }
    dispatch(clearUser());
    setIsOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-20 border-b border-[#d0d7de]/60 bg-white/70 backdrop-blur-xl transition-colors duration-300 dark:border-[#30363d]/60 dark:bg-[#0d1117]/70">
      <nav className="flex w-full items-center justify-between px-6 py-4 lg:px-12">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0969da] dark:bg-[#2f81f7]">
            <div className="h-3.5 w-3.5 rounded-sm bg-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1f2328] dark:text-[#e6edf3]">
            CareerOS
          </span>
        </Link>

        <div className="flex items-center gap-3 relative">
          <ThemeToggle />
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f2328] text-sm font-semibold text-white shadow-sm transition hover:bg-[#1f2328]/90 dark:bg-[#e6edf3] dark:text-[#0d1117] dark:hover:bg-[#e6edf3]/90"
                aria-label="Open profile menu"
              >
                {userInitial}
              </button>

              {isOpen && (
                <div className="absolute right-0 z-30 mt-3 w-52 overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-xl shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                  <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
                    <p className="text-sm font-semibold">{user.fullName || user.email}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                  </div>
                  <Link
                    to="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            isHome && (
              <>
                <Link
                  to="/login"
                  className="hidden text-sm font-semibold text-[#656d76] transition hover:text-[#1f2328] sm:block dark:text-[#8b949e] dark:hover:text-[#e6edf3]"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="rounded-lg bg-[#1f2328] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1f2328]/90 dark:bg-[#e6edf3] dark:text-[#0d1117] dark:hover:bg-[#e6edf3]/90"
                >
                  Get started
                </Link>
              </>
            )
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
