import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PostJobPage = () => {
  const [jobId, setJobId] = useState(0);
  const [jobName, setJobName] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jobExperienceRequired, setJobExperienceRequired] = useState("");
  const [jobTechStack, setJobTechStack] = useState([]);

  const navigate = useNavigate();

  function handleCreateJob(event) {
    event.preventDefault();
    const newJob = {
      jobId: jobId,
      jobName: jobName,
      jobDescription: jobDescription,
      jobExperienceRequired: jobExperienceRequired,
      jobTechStack: jobTechStack,
    };
    fetch("http://localhost:8080/job", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newJob),
    })
      .then((res) => res.json())
      .then(() => navigate("/jobs"));
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-blue-100 px-6 py-10">
      <form
        onSubmit={handleCreateJob}
        className="w-full max-w-xl bg-white/90 backdrop-blur-xl p-10 rounded-3xl 
                   shadow-2xl border border-gray-200 transition-all duration-300
                   hover:shadow-blue-300"
      >
        {/* Title */}
        <h2 className="text-3xl font-bold text-blue-700 mb-8 text-center">
          Post a New Job
        </h2>

        <div className="space-y-6">
          {/* Job ID */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Job ID
            </label>
            <input
              value={jobId}
              onChange={(e) => setJobId(e.target.value)}
              type="number"
              className="w-full p-3 rounded-xl border border-gray-300 
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter Job ID"
            />
          </div>

          {/* Job Name */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Job Name
            </label>
            <input
              value={jobName}
              onChange={(e) => setJobName(e.target.value)}
              type="text"
              className="w-full p-3 rounded-xl border border-gray-300 
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter Job Title"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Job Description
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows="3"
              className="w-full p-3 rounded-xl border border-gray-300 
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              placeholder="Describe the role"
            ></textarea>
          </div>

          {/* Experience Required */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Experience Required
            </label>
            <input
              value={jobExperienceRequired}
              onChange={(e) => setJobExperienceRequired(e.target.value)}
              type="text"
              className="w-full p-3 rounded-xl border border-gray-300 
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., 2 years"
            />
          </div>

          {/* Tech Stack */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Tech Stack (comma separated)
            </label>
            <input
              value={jobTechStack.join(", ")}
              onChange={(e) =>
                setJobTechStack(e.target.value.split(",").map((t) => t.trim()))
              }
              type="text"
              className="w-full p-3 rounded-xl border border-gray-300 
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., React, Node.js, MySQL"
            />

            <div className="flex flex-wrap gap-2 mt-3">
              {jobTechStack
                .filter((t) => t.trim() !== "")
                .map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-700 text-xs 
                               rounded-full border border-blue-200 shadow-sm"
                  >
                    {tech.trim()}
                  </span>
                ))}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full mt-8 py-3 bg-blue-600 text-white rounded-xl 
                     text-lg font-semibold shadow-lg hover:bg-blue-700 
                     transition-all duration-300 hover:-translate-y-1"
        >
          Post Job
        </button>
      </form>
    </div>
  );
};

export default PostJobPage;
