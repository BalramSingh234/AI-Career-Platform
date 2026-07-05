import SearchBar from "./SearchBar";
import DashboardCard from "./DashboardCard";
import "../../styles/hero.css";
function Hero() {
    return (
        <>
            <section className="py-5">
                <div className="container">
                    <div className="row  align-items-center">
                        {/* Left Side */}
                        <div className="col-lg-6">
                            <h1 className="hero-title">Find your Dream Job with AI </h1>

                            <p className="hero-subtitle">
                                Discover jobs, build ATS-friendly resumes, and prepare for interviews with AI-powered tools.
                            </p>
                            <SearchBar />
                        </div>

                        {/* Right Side */}
                        <div className="col-lg-6">
                            <DashboardCard />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
export default Hero;