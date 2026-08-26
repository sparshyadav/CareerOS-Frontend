import BackgroundGrid from "../components/BackgroundGrid";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import {useSelector} from "react-redux";

function HomePage() {
  const user = useSelector((state) => state.auth.user);
  console.log("Parent User: ", user);
  return (
    <div className="relative min-h-screen overflow-hidden bg-white text-[#1f2328] transition-colors duration-300 dark:bg-[#0d1117] dark:text-[#e6edf3]">
      <BackgroundGrid />
      <div className="relative z-10">
        <Navbar user={user} />
        <Hero user={user} />
      </div>
    </div>
  );
}

export default HomePage;
