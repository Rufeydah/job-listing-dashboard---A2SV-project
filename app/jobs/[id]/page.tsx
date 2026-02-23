import { jobs } from "@/app/data/jobs";
import { notFound } from "next/navigation";
import Link from "next/link";

type Props = {
  params: { id: string };
};

export default function JobDetails({ params }: Props) {
  const job = jobs.find((j) => j.id === params.id);

  if (!job) return notFound();

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* LEFT SIDE */}
        <div className="md:col-span-2 space-y-6">
          {/* Header Card */}
          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <div className="flex items-start gap-6">
              <img
                src={job.avatar}
                alt="avatar"
                className="w-20 h-20 rounded-full object-cover"
              />

              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  {job.title}
                </h1>
                <p className="text-gray-500 mt-1">
                  {job.company} • {job.location}
                </p>
                <p className="text-sm text-blue-600 mt-2">
                  {job.applicants} Applicants
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Description
            </h2>
            <p className="text-gray-600 leading-relaxed">{job.description}</p>
          </div>

          {/* Responsibilities */}
          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Responsibilities
            </h2>

            <ul className="space-y-3">
              {job.responsibilities.map((item, index) => (
                <li key={index} className="flex gap-3 text-gray-600">
                  <span className="text-green-500 font-bold">✔</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Skills */}
          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Required Skills
            </h2>

            <div className="flex flex-wrap gap-3">
              {job.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="bg-white p-8 rounded-2xl shadow-sm h-fit">
          <h2 className="text-lg font-semibold text-gray-800 mb-6">
            About this Job
          </h2>

          <div className="space-y-5 text-sm text-gray-600">
            <div>
              <p className="font-medium text-gray-800">Job Type</p>
              <p>{job.type}</p>
            </div>

            <div>
              <p className="font-medium text-gray-800">Salary</p>
              <p>{job.salary}</p>
            </div>

            <div>
              <p className="font-medium text-gray-800">Location</p>
              <p>{job.location}</p>
            </div>
          </div>

          <button className="mt-8 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">
            Apply Now
          </button>

          <Link
            href="/"
            className="block text-center mt-4 text-sm text-gray-400 hover:text-gray-600"
          >
            ← Back to Jobs
          </Link>
        </div>
      </div>
    </div>
  );
}
