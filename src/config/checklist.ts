import { ChecklistItemConfig, UserProfile } from "@/lib/types";
import { addDays, optEndDate } from "@/lib/deadlines";

export const checklistItems: ChecklistItemConfig[] = [
  // Phase 1 — Pre-OPT Application
  {
    key: "schedule-dso-meeting",
    title: "Schedule DSO Meeting",
    description:
      "Meet with your Designated School Official (DSO) at your school's International Student Office to discuss OPT eligibility and get your I-20 endorsed for OPT. This is required before you can file your application.",
    phase: 1,
    deadlineCalc: (grad) => addDays(grad, -90),
    deadlineLabel: "90 days before graduation",
    govLink: "https://studyinthestates.dhs.gov/students/optional-practical-training",
    showCondition: () => true,
  },
  {
    key: "prepare-i765-package",
    title: "Prepare I-765 Application Package",
    description:
      "Gather all required documents: completed Form I-765, two passport-style photos, I-20 with OPT recommendation from DSO, I-94 arrival record, passport biographical page, and copies of any previous EADs. Having everything ready prevents delays.",
    phase: 1,
    deadlineCalc: (grad) => addDays(grad, -90),
    deadlineLabel: "90 days before graduation",
    govLink: "https://www.uscis.gov/i-765",
    showCondition: () => true,
  },
  {
    key: "file-i765",
    title: "File I-765 with USCIS",
    description:
      "Submit your OPT application (Form I-765) to USCIS. You can file up to 90 days before your program end date and no later than 60 days after. Filing earlier gives you more buffer for processing delays.",
    phase: 1,
    deadlineCalc: (grad) => addDays(grad, 60),
    deadlineLabel: "No later than 60 days after graduation",
    govLink: "https://www.uscis.gov/i-765",
    showCondition: () => true,
  },

  // Phase 2 — OPT Period
  {
    key: "report-employer-dso",
    title: "Report Employer to DSO",
    description:
      "You must report your employer information to your DSO within 10 days of starting employment. This includes company name, address, and your start date. Failure to report can result in SEVIS record termination.",
    phase: 2,
    deadlineCalc: () => null, // Dynamic — depends on employment start
    deadlineLabel: "Within 10 days of starting employment",
    govLink: "https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students",
    showCondition: () => true,
  },
  {
    key: "track-unemployment",
    title: "Track Unemployment Days",
    description:
      "On post-completion OPT, you are limited to 90 cumulative days of unemployment. On STEM OPT, this extends to 150 days. Exceeding the limit can result in loss of status. Keep a personal log of any gaps in employment.",
    phase: 2,
    deadlineCalc: () => null,
    deadlineLabel: "Ongoing — monitor throughout OPT",
    govLink: "https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students",
    showCondition: () => true,
  },
  {
    key: "evaluate-stem-opt",
    title: "Evaluate STEM OPT Extension",
    description:
      "If your degree is in a STEM-designated field, you may be eligible for a 24-month extension of your OPT. Start evaluating this option 90 days before your current OPT expires to ensure you have time to prepare and file.",
    phase: 2,
    deadlineCalc: (grad) => addDays(optEndDate(grad), -90),
    deadlineLabel: "90 days before OPT expiration",
    govLink: "https://www.ice.gov/sevis/practical-training",
    showCondition: (p: UserProfile) => p.is_stem,
  },
  {
    key: "complete-i983",
    title: "Complete I-983 Training Plan with Employer",
    description:
      "The I-983 Training Plan must be completed jointly with your employer. It outlines your learning objectives and how your employment relates to your degree. Your employer must sign it, and it's required for the STEM OPT application.",
    phase: 2,
    deadlineCalc: (grad) => addDays(optEndDate(grad), -60),
    deadlineLabel: "Submit with STEM OPT application",
    govLink: "https://www.ice.gov/sevis/practical-training",
    showCondition: (p: UserProfile) => p.is_stem,
  },
  {
    key: "file-stem-opt",
    title: "File STEM OPT Extension",
    description:
      "Submit your STEM OPT extension application: Form I-765, completed I-983 Training Plan, and an updated I-20 with STEM OPT recommendation from your DSO. You must file before your current OPT expires.",
    phase: 2,
    deadlineCalc: (grad) => optEndDate(grad),
    deadlineLabel: "Before OPT expires",
    govLink: "https://www.uscis.gov/i-765",
    showCondition: (p: UserProfile) => p.is_stem,
  },

  // Phase 3 — H-1B Transition
  {
    key: "discuss-h1b-sponsorship",
    title: "Discuss H-1B Sponsorship with Employer",
    description:
      "Have an early conversation with your employer about H-1B sponsorship. Many companies require 3–6 months of internal legal review and budget approval. Starting this conversation early gives your employer time to prepare.",
    phase: 3,
    deadlineCalc: () => null,
    deadlineLabel: "By January of your target lottery year",
    govLink: "https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations",
    showCondition: (p: UserProfile) => p.career_goal === "employer" || p.has_offer,
  },
  {
    key: "register-h1b-lottery",
    title: "Register for H-1B Lottery",
    description:
      "Your employer (or their attorney) must submit an electronic registration during the March registration period, including the $215 registration fee. Selection is random — if selected, your employer can then file the full H-1B petition.",
    phase: 3,
    deadlineCalc: () => null,
    deadlineLabel: "March registration window",
    govLink: "https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations",
    showCondition: (p: UserProfile) => p.career_goal === "employer" || p.has_offer,
  },
  {
    key: "employer-files-i129",
    title: "If Selected: Employer Files I-129",
    description:
      "If selected in the H-1B lottery, your employer must file Form I-129 (Petition for Nonimmigrant Worker) within 90 days of selection notification. This includes supporting documents proving the specialty occupation and your qualifications.",
    phase: 3,
    deadlineCalc: () => null,
    deadlineLabel: "Within 90 days of lottery selection",
    govLink: "https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations",
    showCondition: (p: UserProfile) => p.career_goal === "employer" || p.has_offer,
  },
  {
    key: "cap-gap-provisions",
    title: "Cap-Gap: Automatic Work Authorization Extension",
    description:
      "If your OPT expires between April 1 and October 1 and you have a pending or approved H-1B petition, your work authorization is automatically extended until October 1 (or until the H-1B petition is denied/withdrawn). No separate filing is required.",
    phase: 3,
    deadlineCalc: () => null,
    deadlineLabel: "Automatic — no action required",
    govLink: "https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations",
    showCondition: (p: UserProfile) => p.career_goal === "employer" || p.has_offer,
  },
];

export function getVisibleChecklist(profile: UserProfile): ChecklistItemConfig[] {
  return checklistItems.filter((item) => item.showCondition(profile));
}

export function getChecklistByPhase(profile: UserProfile) {
  const visible = getVisibleChecklist(profile);
  return {
    1: visible.filter((i) => i.phase === 1),
    2: visible.filter((i) => i.phase === 2),
    3: visible.filter((i) => i.phase === 3),
  };
}

export const phaseLabels: Record<number, string> = {
  1: "Pre-OPT Application",
  2: "OPT Period",
  3: "H-1B Transition",
};
