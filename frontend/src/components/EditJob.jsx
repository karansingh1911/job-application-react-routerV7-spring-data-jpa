import { useNavigate } from "react-router-dom";

const EditJob = ({ job }) => {
  const navigate = useNavigate();
  function handleEditJob() {
    navigate(`/edit/${job.jobId}`);
  }
  return (
    <button
      onClick={handleEditJob}
      className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 
             rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg 
             transition-all duration-200"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.862 4.487l1.651 1.65a2.121 2.121 0 010 3l-9.193 9.193L5 19l.669-4.32 9.193-9.193a2.121 2.121 0 013 0z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 6l3 3" />
      </svg>
      Edit
    </button>
  );
};
export default EditJob;
