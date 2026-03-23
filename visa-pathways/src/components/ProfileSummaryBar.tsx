"use client";

import { UserProfile } from "@/lib/types";
import { formatDate } from "@/lib/deadlines";

const goalLabels: Record<string, string> = {
  employer: "Work for an employer",
  startup: "Start a company",
  undecided: "Undecided",
};

interface Props {
  profile: UserProfile;
  onEdit: () => void;
}

export default function ProfileSummaryBar({ profile, onEdit }: Props) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap gap-6 text-sm">
        <div>
          <span className="text-gray-500">Status</span>
          <p className="font-semibold text-navy">{profile.visa_status}</p>
        </div>
        <div>
          <span className="text-gray-500">Graduation</span>
          <p className="font-semibold text-navy">
            {formatDate(new Date(profile.graduation_date))}
          </p>
        </div>
        <div>
          <span className="text-gray-500">Degree</span>
          <p className="font-semibold text-navy">{profile.degree_level}</p>
        </div>
        <div>
          <span className="text-gray-500">STEM</span>
          <p className="font-semibold text-navy">{profile.is_stem ? "Yes" : "No"}</p>
        </div>
        <div>
          <span className="text-gray-500">Job Offer</span>
          <p className="font-semibold text-navy">{profile.has_offer ? "Yes" : "No"}</p>
        </div>
        <div>
          <span className="text-gray-500">Goal</span>
          <p className="font-semibold text-navy">{goalLabels[profile.career_goal]}</p>
        </div>
      </div>
      <button
        onClick={onEdit}
        className="text-sm font-medium text-navy border border-navy rounded-lg px-4 py-2 hover:bg-navy hover:text-white transition-colors"
      >
        Edit Profile
      </button>
    </div>
  );
}
