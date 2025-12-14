import Job from "./Job";

const Jobs = ({ jobs, onDelete }) => {
  return (
    <ul className="flex items-center justify-center min-h-[80vh] px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 px-6">
        {jobs &&
          jobs.map((job, index) => (
            <Job key={index} job={job} onDelete={onDelete} />
          ))}
      </div>
    </ul>
  );
};
export default Jobs;
