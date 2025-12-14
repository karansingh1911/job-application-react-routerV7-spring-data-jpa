import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditJobPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [jobId, setJobId] = useState();
  const [jobName, setJobName] = useState("");
  const [jobExperienceRequired, setJobExperienceRequired] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jobTechStack, setJobTechStack] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8080/job/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setJobId(data.jobId);
        setJobName(data.jobName);
        setJobDescription(data.jobDescription);
        setJobExperienceRequired(data.jobExperienceRequired);
        setJobTechStack(data.jobTechStack);
      });
  }, [id]);

  function handleSubmitForm(e) {
    e.preventDefault();

    const updatedJobObject = {
      jobId,
      jobName,
      jobDescription,
      jobExperienceRequired,
      jobTechStack,
    };

    fetch("http://localhost:8080/job", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedJobObject),
    })
      .then((res) => res.json())
      .then(() => navigate("/success"));
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-blue-50 to-blue-100 px-12">
      <form
        onSubmit={handleSubmitForm}
        className="w-full max-w-xl bg-white/90 backdrop-blur-xl p-10 rounded-3xl shadow-2xl 
                   border border-gray-200 transition-all duration-300 hover:shadow-blue-300/40"
      >
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center tracking-tight">
          Edit Job Details
        </h2>

        <div className="space-y-6">
          {/* Job ID */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Job ID
            </label>
            <input
              type="number"
              value={jobId}
              onChange={(e) => setJobId(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 bg-white
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                         shadow-sm text-sm"
            />
          </div>

          {/* Job Name */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Job Name
            </label>
            <input
              type="text"
              value={jobName}
              onChange={(e) => setJobName(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 bg-white
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                         shadow-sm text-sm"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Job Description
            </label>
            <textarea
              rows={3}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 bg-white 
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                         shadow-sm text-sm resize-none"
            ></textarea>
          </div>

          {/* Experience */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Experience Required
            </label>
            <input
              type="text"
              value={jobExperienceRequired}
              onChange={(e) => setJobExperienceRequired(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 bg-white
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                         shadow-sm text-sm"
            />
          </div>

          {/* Tech Stack */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Tech Stack (comma separated)
            </label>
            <input
              type="text"
              value={jobTechStack.join(", ")}
              onChange={(e) =>
                setJobTechStack(e.target.value.split(",").map((t) => t.trim()))
              }
              className="w-full p-3 rounded-xl border border-gray-300 bg-white
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                         shadow-sm text-sm"
            />

            <div className="flex flex-wrap gap-2 mt-3 max-h-20 overflow-auto">
              {jobTechStack.map((tech, index) => (
                <span
                  index={index}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full shadow-sm 
                             text-xs font-medium border border-blue-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="w-full mt-8 py-3 bg-blue-600 text-white rounded-xl 
                     text-base font-semibold shadow-lg hover:bg-blue-700 
                     transition-all duration-300 transform hover:-translate-y-1"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditJobPage;
