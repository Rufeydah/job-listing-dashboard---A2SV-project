import JobCard from "./components/JobCard";
import { jobs } from "./data/jobs";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Job Listing Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            id={job.id}
            title={job.title}
            company={job.company}
            location={job.location}
            description={job.description}
            applicants={job.applicants}
            avatar={job.avatar}
          />
        ))}
      </div>
    </main>
  );
}
