import EditJob from "./EditJob";
import DeleteJob from "./DeleteJob";

const Job = ({ job, onDelete }) => {
  return (
    <div
      className="relative bg-white/90 backdrop-blur-xl border border-gray-200 
                 rounded-2xl p-5 shadow-md hover:shadow-xl transition-all 
                 duration-300 hover:-translate-y-2 hover:border-blue-300"
    >
      {/* Accent Bar */}
      <div className="absolute top-0 left-0 w-full h-1.5 overflow-hidden rounded-2xl">
        <div
          className="w-full h-full bg-linear-to-r from-blue-500 via-blue-300 to-blue-500 
               animate-[shimmer_2s_linear_infinite]"
        ></div>
      </div>

      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 bg-blue-100 text-blue-700 flex items-center justify-center rounded-lg font-bold shadow-sm">
          {job.jobName.charAt(0)}
        </div>
        <h2 className="text-xl font-bold text-gray-800">{job.jobName}</h2>
      </div>

      {/* Job ID */}
      <p className="text-xs text-gray-500 mb-2">
        Job ID: <span className="font-semibold text-gray-700">{job.jobId}</span>
      </p>

      {/* Description */}
      <p className="text-gray-700 text-sm mb-3 border-l-4 border-blue-300 pl-2 leading-snug">
        {job.jobDescription}
      </p>

      {/* Experience */}
      <div className="mb-3">
        <p className="text-gray-800 font-semibold text-sm">Experience</p>
        <p className="text-blue-600 font-bold text-base">
          {job.jobExperienceRequired}
        </p>
      </div>

      {/* Tech Stack */}
      <div className="mb-4">
        <p className="font-semibold text-gray-800 text-sm mb-1">Tech Stack</p>

        <div className="flex flex-wrap gap-2">
          {job.jobTechStack?.map((tech, index) => (
            <span
              key={index}
              className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full 
                         text-xs font-medium shadow-sm border border-blue-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 my-3"></div>

      {/* Actions */}
      <div className="flex justify-between pt-1">
        <EditJob job={job} />
        <DeleteJob job={job} onDelete={onDelete} />
      </div>
    </div>
  );
};

export default Job;
