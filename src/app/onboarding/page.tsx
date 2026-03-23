"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "@/lib/supabase";
import type { VisaStatus, DegreeLevel, CareerGoal } from "@/lib/types";

export default function OnboardingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    visa_status: "F-1 Student" as VisaStatus,
    graduation_date: "",
    degree_level: "Masters" as DegreeLevel,
    is_stem: false,
    has_offer: false,
    career_goal: "employer" as CareerGoal,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await getSupabase()
        .from("user_profiles")
        .insert({
          visa_status: form.visa_status,
          graduation_date: form.graduation_date,
          degree_level: form.degree_level,
          is_stem: form.is_stem,
          has_offer: form.has_offer,
          career_goal: form.career_goal,
        })
        .select("id")
        .single();

      if (error) throw error;

      localStorage.setItem("visa_pathways_user_id", data.id);
      router.push("/dashboard");
    } catch (err) {
      console.error("Error saving profile:", err);
      alert("Failed to save profile. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-navy text-white">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <span className="text-lg font-semibold tracking-tight">Visa Pathways</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">Tell us about yourself</h1>
          <p className="text-gray-600">
            We&apos;ll use this to build your personalized immigration timeline and checklist.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 space-y-6">
          {/* Visa Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Current Visa Status
            </label>
            <select
              value={form.visa_status}
              onChange={(e) => setForm({ ...form, visa_status: e.target.value as VisaStatus })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-navy focus:border-navy outline-none"
            >
              <option value="F-1 Student">F-1 Student</option>
              <option value="On OPT">On OPT</option>
              <option value="On STEM OPT">On STEM OPT</option>
              <option value="H-1B Pending">H-1B Pending</option>
            </select>
          </div>

          {/* Graduation Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Expected Graduation Date
            </label>
            <input
              type="date"
              required
              value={form.graduation_date}
              onChange={(e) => setForm({ ...form, graduation_date: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-navy focus:border-navy outline-none"
            />
          </div>

          {/* Degree Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Degree Level
            </label>
            <select
              value={form.degree_level}
              onChange={(e) => setForm({ ...form, degree_level: e.target.value as DegreeLevel })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-navy focus:border-navy outline-none"
            >
              <option value="Bachelors">Bachelors</option>
              <option value="Masters">Masters</option>
              <option value="PhD">PhD</option>
            </select>
          </div>

          {/* STEM Toggle */}
          <div className="flex items-center justify-between py-2">
            <div>
              <span className="text-sm font-medium text-gray-700">Is your major STEM-designated?</span>
              <p className="text-xs text-gray-500 mt-0.5">This affects your OPT extension eligibility</p>
            </div>
            <button
              type="button"
              onClick={() => setForm({ ...form, is_stem: !form.is_stem })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                form.is_stem ? "bg-navy" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  form.is_stem ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Job Offer Toggle */}
          <div className="flex items-center justify-between py-2">
            <div>
              <span className="text-sm font-medium text-gray-700">Do you have a job offer?</span>
              <p className="text-xs text-gray-500 mt-0.5">Affects H-1B transition planning</p>
            </div>
            <button
              type="button"
              onClick={() => setForm({ ...form, has_offer: !form.has_offer })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                form.has_offer ? "bg-navy" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  form.has_offer ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Career Goal */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Career Goal
            </label>
            <select
              value={form.career_goal}
              onChange={(e) => setForm({ ...form, career_goal: e.target.value as CareerGoal })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-navy focus:border-navy outline-none"
            >
              <option value="employer">Work for an employer</option>
              <option value="startup">Start a company</option>
              <option value="undecided">Undecided</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading || !form.graduation_date}
            className="w-full bg-navy text-white font-semibold py-3 rounded-lg hover:bg-navy-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Saving..." : "Build My Pathway"}
          </button>
        </form>
      </main>
    </div>
  );
}
