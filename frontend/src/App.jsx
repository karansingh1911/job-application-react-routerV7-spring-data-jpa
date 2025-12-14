import Jobs from "./components/Jobs";

import Searchbar from "./components/Searchbar";
import Nav from "./components/Nav";
import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import JobsPage from "./pages/JobsPage";
import { useState } from "react";
import EditJobPage from "./pages/EditJobPage";
import SuccessPage from "./pages/SuccessPage";
import PostJobPage from "./pages/PostJobPage";
export default function App() {
  const [jobs, setJobs] = useState([]);

  function handleDeleteJob(id) {
    setJobs((oldJobs) => oldJobs.filter((job) => job.jobId !== id));
  }

  return (
    <div>
      <Nav />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              onDeleteJobs={handleDeleteJob}
              setJobs={setJobs}
              jobs={jobs}
            />
          }
        />
        <Route
          path="/home"
          element={
            <Home
              onDeleteJobs={handleDeleteJob}
              setJobs={setJobs}
              jobs={jobs}
            />
          }
        />

        <Route
          path="/jobs"
          element={
            <JobsPage
              onDeleteJobs={handleDeleteJob}
              jobs={jobs}
              setJobs={setJobs}
            />
          }
        />
        <Route path="/edit/:id" element={<EditJobPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/job" element={<PostJobPage />} />
      </Routes>
    </div>
  );
}
