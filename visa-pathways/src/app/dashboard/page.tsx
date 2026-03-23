"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "@/lib/supabase";
import type { UserProfile, ChecklistStatus } from "@/lib/types";
import ProfileSummaryBar from "@/components/ProfileSummaryBar";
import EditProfileModal from "@/components/EditProfileModal";
import Timeline from "@/components/Timeline";
import Checklist from "@/components/Checklist";
import DecisionCards from "@/components/DecisionCards";
import AIAdvisor from "@/components/AIAdvisor";
import Resources from "@/components/Resources";
import ComingSoon from "@/components/ComingSoon";
import ExportButton from "@/components/ExportButton";

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [progress, setProgress] = useState<Record<string, ChecklistStatus>>({});
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"pathway" | "advisor">("pathway");

  useEffect(() => {
    const loadData = async () => {
      const userId = localStorage.getItem("visa_pathways_user_id");
      if (!userId) {
        router.push("/onboarding");
        return;
      }

      try {
        // Load profile
        const { data: profileData, error: profileError } = await getSupabase()
          .from("user_profiles")
          .select("*")
          .eq("id", userId)
          .single();

        if (profileError || !profileData) {
          localStorage.removeItem("visa_pathways_user_id");
          router.push("/onboarding");
          return;
        }

        setProfile(profileData as UserProfile);

        // Load checklist progress
        const { data: progressData } = await getSupabase()
          .from("checklist_progress")
          .select("*")
          .eq("user_id", userId);

        if (progressData) {
          const progressMap: Record<string, ChecklistStatus> = {};
          for (const item of progressData) {
            progressMap[item.item_key] = item.status as ChecklistStatus;
          }
          setProgress(progressMap);
        }
      } catch (err) {
        console.error("Error loading data:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router]);

  const handleProgressChange = (key: string, status: ChecklistStatus) => {
    setProgress((prev) => ({ ...prev, [key]: status }));
  };

  const handleProfileSave = (updated: UserProfile) => {
    setProfile(updated);
    setShowEditModal(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading your pathway...</div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-navy text-white">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-lg font-semibold tracking-tight">Visa Pathways</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab("pathway")}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "pathway"
                  ? "bg-white/20 text-white"
                  : "text-white/70 hover:text-white"
              }`}
            >
              My Pathway
            </button>
            <button
              onClick={() => setActiveTab("advisor")}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "advisor"
                  ? "bg-white/20 text-white"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Ask Visa Pathways
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Profile Summary + Export */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <ProfileSummaryBar profile={profile} onEdit={() => setShowEditModal(true)} />
          </div>
          <ExportButton profile={profile} progress={progress} />
        </div>

        {activeTab === "pathway" ? (
          <>
            {/* Timeline */}
            <Timeline profile={profile} />

            {/* Checklist */}
            <div>
              <h2 className="text-lg font-semibold text-navy mb-4">Your Checklist</h2>
              <Checklist
                profile={profile}
                progress={progress}
                onProgressChange={handleProgressChange}
              />
            </div>

            {/* Decision Cards */}
            <DecisionCards profile={profile} />

            {/* Resources */}
            <Resources />

            {/* Coming Soon */}
            <ComingSoon />
          </>
        ) : (
          <AIAdvisor profile={profile} />
        )}
      </main>

      {/* Disclaimer Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-8">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <p className="text-xs text-gray-400 text-center">
            This tool provides general guidance only and does not constitute legal advice.
            Consult a qualified immigration attorney for advice on your specific situation.
          </p>
        </div>
      </footer>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <EditProfileModal
          profile={profile}
          onClose={() => setShowEditModal(false)}
          onSave={handleProfileSave}
        />
      )}
    </div>
  );
}
