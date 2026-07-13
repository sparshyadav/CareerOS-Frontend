// RegisterPage — route-level page. Composes AuthHero + RegisterForm + AuthFooter.

import AuthHero from "../components/AuthHero";
import RegisterForm from "../components/RegisterForm";
import AuthFooter from "../components/AuthFooter";

function RegisterPage() {
  return (
    <div className="min-h-screen w-full bg-white lg:grid lg:grid-cols-2">
      {/* Left panel */}
      <div className="hidden lg:block">
        <AuthHero />
      </div>

      {/* Right panel */}
      <div className="flex min-h-screen flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="flex flex-1 items-center justify-center">
          <RegisterForm />
        </div>
        <div className="pt-10">
          <AuthFooter />
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
