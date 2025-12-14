const DeleteJob = ({ job, onDelete }) => {
  function handleDeleteJob() {
    fetch(`http://localhost:8080/job/${job.jobId}`, { method: "DELETE" }).then(
      () => {
        console.log(
          `The job has been deleted with id ${job.jobId} and ${job.jobName}`
        );
        onDelete(job.jobId);
      }
    );
  }
  return (
    <button
      onClick={handleDeleteJob}
      className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 
             rounded-lg hover:bg-red-200 transition-all duration-200"
    >
      {/* Delete Icon (heroicons style) */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.8}
        stroke="currentColor"
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 7h12M9 7V5h6v2m-1 4v6m-4-6v6m9-10v10a2 2 0 01-2 2H8a2 2 0 01-2-2V7h12z"
        />
      </svg>
      Delete Job
    </button>
  );
};
export default DeleteJob;
