"use client";

import { useState } from "react";
import { UserProfile, ChecklistStatus } from "@/lib/types";
import { getVisibleChecklist } from "@/config/checklist";
import { formatDate } from "@/lib/deadlines";

interface Props {
  profile: UserProfile;
  progress: Record<string, ChecklistStatus>;
}

const statusLabels: Record<ChecklistStatus, string> = {
  NOT_STARTED: "Not Started",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};

const goalLabels: Record<string, string> = {
  employer: "Work for an employer",
  startup: "Start a company",
  undecided: "Undecided",
};

export default function ExportButton({ profile, progress }: Props) {
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);

    try {
      const html2pdf = (await import("html2pdf.js")).default;

      const items = getVisibleChecklist(profile);
      const gradDate = new Date(profile.graduation_date);

      const html = `
        <div style="font-family: 'Helvetica Neue', sans-serif; padding: 40px; color: #1a1a2e;">
          <h1 style="color: #1B3A5C; font-size: 24px; margin-bottom: 4px;">Visa Pathways — My Checklist</h1>
          <p style="color: #666; font-size: 12px; margin-bottom: 24px;">
            Generated ${formatDate(new Date())}
          </p>

          <div style="background: #f8f9fa; border-radius: 8px; padding: 16px; margin-bottom: 24px; font-size: 13px;">
            <strong>Profile:</strong>
            ${profile.visa_status} · ${profile.degree_level} ·
            Graduation: ${formatDate(gradDate)} ·
            STEM: ${profile.is_stem ? "Yes" : "No"} ·
            Job Offer: ${profile.has_offer ? "Yes" : "No"} ·
            Goal: ${goalLabels[profile.career_goal]}
          </div>

          ${[1, 2, 3]
            .map((phase) => {
              const phaseItems = items.filter((i) => i.phase === phase);
              if (phaseItems.length === 0) return "";
              const labels: Record<number, string> = {
                1: "Pre-OPT Application",
                2: "OPT Period",
                3: "H-1B Transition",
              };
              return `
                <h2 style="color: #1B3A5C; font-size: 16px; margin-top: 20px; margin-bottom: 12px; border-bottom: 1px solid #e5e7eb; padding-bottom: 8px;">
                  Phase ${phase}: ${labels[phase]}
                </h2>
                ${phaseItems
                  .map((item) => {
                    const status = progress[item.key] || "NOT_STARTED";
                    const deadline = item.deadlineCalc(gradDate);
                    return `
                      <div style="margin-bottom: 12px; padding: 10px; border: 1px solid #e5e7eb; border-radius: 6px;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                          <strong style="font-size: 13px;">${item.title}</strong>
                          <span style="font-size: 11px; padding: 2px 8px; border-radius: 12px; background: ${
                            status === "DONE" ? "#dcfce7" : status === "IN_PROGRESS" ? "#fef3c7" : "#f3f4f6"
                          }; color: ${
                            status === "DONE" ? "#166534" : status === "IN_PROGRESS" ? "#92400e" : "#4b5563"
                          };">${statusLabels[status]}</span>
                        </div>
                        <p style="font-size: 11px; color: #666; margin-top: 4px;">${item.description}</p>
                        <p style="font-size: 11px; color: #999; margin-top: 4px;">
                          ${deadline ? `Deadline: ${formatDate(deadline)}` : `Timing: ${item.deadlineLabel}`}
                        </p>
                      </div>
                    `;
                  })
                  .join("")}
              `;
            })
            .join("")}

          <p style="margin-top: 32px; font-size: 10px; color: #999; text-align: center;">
            This document provides general guidance only and does not constitute legal advice.
            Consult a qualified immigration attorney for advice on your specific situation.
          </p>
        </div>
      `;

      const container = document.createElement("div");
      container.innerHTML = html;
      document.body.appendChild(container);

      await html2pdf()
        .set({
          margin: 0.5,
          filename: "visa-pathways-checklist.pdf",
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
        })
        .from(container)
        .save();

      document.body.removeChild(container);
    } catch (err) {
      console.error("Export error:", err);
      alert("Failed to export PDF. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={exporting}
      className="inline-flex items-center gap-2 text-sm font-medium text-navy border border-navy rounded-lg px-4 py-2 hover:bg-navy hover:text-white transition-colors disabled:opacity-50"
    >
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
      </svg>
      {exporting ? "Exporting..." : "Export My Checklist"}
    </button>
  );
}
