import AuthHero from "../components/AuthHero";
import LoginForm from "../components/LoginForm";
import AuthFooter from "../components/AuthFooter";

function LoginPage() {
  return (
    <div className="min-h-screen w-full bg-white lg:grid lg:grid-cols-2">
      {/* Left panel */}
      <div className="hidden lg:block">
        <AuthHero />
      </div>

      {/* Right panel */}
      <div className="flex min-h-screen flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="flex flex-1 items-center justify-center">
          <LoginForm />
        </div>
        <div className="pt-10">
          <AuthFooter />
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
