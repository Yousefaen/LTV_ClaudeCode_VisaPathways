"use client";

import { useState } from "react";
import { getSupabase } from "@/lib/supabase";
import type { UserProfile, VisaStatus, DegreeLevel, CareerGoal } from "@/lib/types";

interface Props {
  profile: UserProfile;
  onClose: () => void;
  onSave: (updated: UserProfile) => void;
}

export default function EditProfileModal({ profile, onClose, onSave }: Props) {
  const [form, setForm] = useState({ ...profile });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await getSupabase()
        .from("user_profiles")
        .update({
          visa_status: form.visa_status,
          graduation_date: form.graduation_date,
          degree_level: form.degree_level,
          is_stem: form.is_stem,
          has_offer: form.has_offer,
          career_goal: form.career_goal,
          updated_at: new Date().toISOString(),
        })
        .eq("id", profile.id);

      if (error) throw error;
      onSave(form);
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-navy">Edit Profile</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Visa Status</label>
            <select
              value={form.visa_status}
              onChange={(e) => setForm({ ...form, visa_status: e.target.value as VisaStatus })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-navy focus:border-navy outline-none"
            >
              <option value="F-1 Student">F-1 Student</option>
              <option value="On OPT">On OPT</option>
              <option value="On STEM OPT">On STEM OPT</option>
              <option value="H-1B Pending">H-1B Pending</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Graduation Date</label>
            <input
              type="date"
              value={form.graduation_date}
              onChange={(e) => setForm({ ...form, graduation_date: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-navy focus:border-navy outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Degree Level</label>
            <select
              value={form.degree_level}
              onChange={(e) => setForm({ ...form, degree_level: e.target.value as DegreeLevel })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-navy focus:border-navy outline-none"
            >
              <option value="Bachelors">Bachelors</option>
              <option value="Masters">Masters</option>
              <option value="PhD">PhD</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">STEM-designated major</span>
            <button
              type="button"
              onClick={() => setForm({ ...form, is_stem: !form.is_stem })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${form.is_stem ? "bg-navy" : "bg-gray-300"}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${form.is_stem ? "translate-x-6" : "translate-x-1"}`} />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Has job offer</span>
            <button
              type="button"
              onClick={() => setForm({ ...form, has_offer: !form.has_offer })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${form.has_offer ? "bg-navy" : "bg-gray-300"}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${form.has_offer ? "translate-x-6" : "translate-x-1"}`} />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Career Goal</label>
            <select
              value={form.career_goal}
              onChange={(e) => setForm({ ...form, career_goal: e.target.value as CareerGoal })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-navy focus:border-navy outline-none"
            >
              <option value="employer">Work for an employer</option>
              <option value="startup">Start a company</option>
              <option value="undecided">Undecided</option>
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-300 rounded-lg py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-navy text-white rounded-lg py-2.5 text-sm font-medium hover:bg-navy-light disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
