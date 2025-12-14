import { useEffect } from "react";
import Job from "../components/Job";

const JobsPage = ({ onDeleteJobs, jobs, setJobs, onEditJob }) => {
  useEffect(() => {
    fetch("http://localhost:8080/jobs")
      .then((resp) => resp.json())
      .then((data) => setJobs(data));
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-blue-100 px-6 py-14">
      {/* Header */}
      <div className="text-center mb-14 animate-fadeIn">
        <h1 className="text-5xl font-extrabold text-blue-800 drop-shadow-sm">
          Explore Job Opportunities
        </h1>
        <p className="mt-3 text-blue-600 text-lg">
          Find roles that match your passion, skills, and experience
        </p>
      </div>

      {/* Container */}
      <div className="max-w-7xl mx-auto">
        {jobs && jobs.length > 0 ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 
                       animate-[fadeIn_0.8s_ease-in-out]"
          >
            {jobs.map((job, index) => (
              <Job
                key={index}
                job={job}
                onDelete={onDeleteJobs}
                onEditJob={onEditJob}
              />
            ))}
          </div>
        ) : (
          <div className="flex justify-center mt-24 animate-fadeIn">
            <p className="text-blue-700 text-xl font-medium">
              No jobs available at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobsPage;
