import { useEffect, useState } from "react";
import Searchbar from "../components/Searchbar";
import Jobs from "../components/Jobs";
import { Link } from "react-router-dom";

const Home = ({ onDeleteJobs, jobs, setJobs }) => {
  const [inputString, setInputString] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/jobs")
      .then((response) => response.json())
      .then((data) => setJobs(data));
  }, []);

  useEffect(() => {
    if (inputString.trim() === "") {
      fetch("http://localhost:8080/jobs")
        .then((response) => response.json())
        .then((data) => setJobs(data));
    } else {
      fetch(`http://localhost:8080/jobs/search/${inputString}`)
        .then((response) => response.json())
        .then((data) => setJobs(data));
    }
  }, [inputString]);

  return (
    <div>
      <div className="relative overflow-hidden bg-linear-to-b from-blue-700 to-blue-900 text-white py-24 px-6 shadow-2xl ">
        {/* Wavy SVG Background */}
        <svg
          className="absolute bottom-0 left-0 w-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,224L80,218.7C160,213,320,203,480,165.3C640,128,800,64,960,58.7C1120,53,1280,107,1360,133.3L1440,160L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
          />
        </svg>

        {/* Floating Shapes */}
        <div className="absolute top-12 left-12 w-24 h-24 bg-blue-300/30 rounded-full animate-ping"></div>
        <div className="absolute top-1/2 right-16 w-28 h-28 bg-blue-500/30 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 bg-blue-400/20 rounded-full animate-pulse"></div>

        {/* Content */}
        <div className="relative max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold drop-shadow-lg">
            Your Future Tech Career Starts Here
          </h1>

          <p className="mt-5 text-lg text-blue-100">
            Discover roles that match your passion — Full-Stack, Cloud, AI, and
            more.
          </p>

          {/* Search Card */}

          {/* CTA Buttons */}
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/jobs"
              className="px-6 py-3 bg-white text-blue-800 font-semibold rounded-xl shadow hover:bg-blue-50 transition"
            >
              Explore Jobs
            </Link>

            <Link
              to="/job"
              className="px-6 py-3 bg-blue-500 bg-opacity-60 border border-white/30 backdrop-blur-md text-white font-semibold rounded-xl shadow hover:bg-blue-600 transition"
            >
              Post a Job
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-10 px-6">
        <Searchbar inputString={inputString} setInputString={setInputString} />
        <Jobs jobs={jobs} onDelete={onDeleteJobs} />
      </div>
    </div>
  );
};

export default Home;
