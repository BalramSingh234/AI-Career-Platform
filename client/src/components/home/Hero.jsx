import SearchBar from "./SearchBar";
import DashboardCard from "./DashboardCard";
import "../../styles/hero.css";
import HeroContent from "./HeroContent";
function Hero({ search, setSearch }) {
    return (
        <>
            <section className="py-5">
                <div className="container">
                    <div className="row  align-items-center">
                        {/* Left Side */}
                        <div className="col-lg-6">
                            <HeroContent
                                title="Find Your Dream Job with AI"
                                subtitle="Discover jobs, build ATS-friendly resumes, and prepare for interviews." />
                            <SearchBar search={search} setSearch={setSearch} />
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