"use client";

import { useState } from "react";
import { UserProfile, ChecklistStatus } from "@/lib/types";
import { getChecklistByPhase, phaseLabels } from "@/config/checklist";
import { formatDate } from "@/lib/deadlines";
import { getSupabase } from "@/lib/supabase";

interface Props {
  profile: UserProfile;
  progress: Record<string, ChecklistStatus>;
  onProgressChange: (key: string, status: ChecklistStatus) => void;
}

const statusCycle: ChecklistStatus[] = ["NOT_STARTED", "IN_PROGRESS", "DONE"];
const statusLabels: Record<ChecklistStatus, string> = {
  NOT_STARTED: "Not Started",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};
const statusColors: Record<ChecklistStatus, string> = {
  NOT_STARTED: "bg-gray-200 text-gray-600",
  IN_PROGRESS: "bg-yellow-100 text-yellow-800",
  DONE: "bg-green-100 text-green-800",
};

export default function Checklist({ profile, progress, onProgressChange }: Props) {
  const phases = getChecklistByPhase(profile);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpand = (key: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const cycleStatus = async (key: string) => {
    const current = progress[key] || "NOT_STARTED";
    const currentIdx = statusCycle.indexOf(current);
    const next = statusCycle[(currentIdx + 1) % statusCycle.length];
    onProgressChange(key, next);

    await getSupabase().from("checklist_progress").upsert(
      {
        user_id: profile.id,
        item_key: key,
        status: next,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,item_key" }
    );
  };

  const gradDate = new Date(profile.graduation_date);

  return (
    <div className="space-y-8">
      {([1, 2, 3] as const).map((phase) => {
        const items = phases[phase];
        if (items.length === 0) return null;

        const doneCount = items.filter((i) => (progress[i.key] || "NOT_STARTED") === "DONE").length;
        const pct = Math.round((doneCount / items.length) * 100);

        return (
          <div key={phase} className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-navy">
                Phase {phase}: {phaseLabels[phase]}
              </h3>
              <span className="text-xs text-gray-500">
                {doneCount}/{items.length} completed
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-2 bg-gray-100 rounded-full mb-5">
              <div
                className="h-2 bg-navy rounded-full transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="space-y-3">
              {items.map((item) => {
                const status = progress[item.key] || "NOT_STARTED";
                const expanded = expandedItems.has(item.key);
                const deadline = item.deadlineCalc(gradDate);

                return (
                  <div
                    key={item.key}
                    className="border border-gray-100 rounded-lg overflow-hidden"
                  >
                    <div
                      className="flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50"
                      onClick={() => toggleExpand(item.key)}
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          cycleStatus(item.key);
                        }}
                        className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}
                      >
                        {statusLabels[status]}
                      </button>
                      <span className="flex-1 text-sm font-medium text-gray-800">
                        {item.title}
                      </span>
                      <svg
                        className={`w-4 h-4 text-gray-400 transition-transform ${expanded ? "rotate-180" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>

                    {expanded && (
                      <div className="px-4 pb-4 border-t border-gray-100 pt-3 space-y-3">
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {item.description}
                        </p>
                        <div className="flex flex-wrap gap-4 text-xs">
                          {deadline && (
                            <span className="text-gray-500">
                              Deadline:{" "}
                              <span className="font-medium text-gray-700">
                                {formatDate(deadline)}
                              </span>
                            </span>
                          )}
                          {!deadline && item.deadlineLabel && (
                            <span className="text-gray-500">
                              Timing: <span className="font-medium text-gray-700">{item.deadlineLabel}</span>
                            </span>
                          )}
                        </div>
                        <a
                          href={item.govLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-navy hover:underline"
                        >
                          View official guidance
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                          </svg>
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
