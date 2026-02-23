import Link from "next/link";

interface JobCardProps {
  id: string;
  avatar: string;
  title: string;
  company: string;
  location: string;
  description: string;
  applicants: number;
}

export default function JobCard({
  id,
  avatar,
  title,
  company,
  location,
  description,
  applicants,
}: JobCardProps) {
  return (
    <Link href={`/jobs/${id}`}>
      <div className="group bg-white rounded-xl shadow-md p-5 flex gap-4 hover:shadow-lg transition cursor-pointer">
        <img
          src={avatar}
          alt="avatar"
          className="w-16 h-16 rounded-full object-cover"
        />

        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition">
            {title}
          </h2>

          <p className="text-sm text-gray-500">
            {company} • {location}
          </p>

          <p className="text-gray-600 mt-2 text-sm line-clamp-2">
            {description}
          </p>

          <p className="mt-3 text-sm text-blue-600">{applicants} Applicants</p>
        </div>
      </div>
    </Link>
  );
}
