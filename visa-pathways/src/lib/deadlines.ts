import { UserProfile, TimelineMilestone } from "./types";

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function optWindowOpens(graduationDate: Date): Date {
  return addDays(graduationDate, -90);
}

export function recommendedFilingDate(graduationDate: Date): Date {
  return addDays(graduationDate, -60);
}

export function optDeadline(graduationDate: Date): Date {
  return addDays(graduationDate, 60);
}

export function optStartDate(graduationDate: Date): Date {
  return graduationDate;
}

export function optEndDate(graduationDate: Date): Date {
  return addDays(graduationDate, 365);
}

export function stemOptExtensionWindow(graduationDate: Date): Date {
  const optEnd = optEndDate(graduationDate);
  return addDays(optEnd, -90);
}

export function nextH1BLotteryRegistration(graduationDate: Date): Date {
  const optEnd = optEndDate(graduationDate);
  let year = optEnd.getFullYear();
  // H-1B lottery registration is in March. If OPT ends before October of that year,
  // target the March before. Otherwise target next year's March.
  const marchDate = new Date(year, 2, 1); // March 1
  if (marchDate < new Date()) {
    year += 1;
  }
  return new Date(year, 2, 1);
}

export function nextH1BStartDate(graduationDate: Date): Date {
  const lottery = nextH1BLotteryRegistration(graduationDate);
  return new Date(lottery.getFullYear(), 9, 1); // October 1
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function daysUntil(date: Date): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function getDeadlineColor(date: Date): "red" | "orange" | "default" {
  const days = daysUntil(date);
  if (days < 0) return "red";
  if (days <= 30) return "orange";
  return "default";
}

export function getTimelineMilestones(profile: UserProfile): TimelineMilestone[] {
  const gradDate = new Date(profile.graduation_date);
  const allMilestones: TimelineMilestone[] = [
    {
      label: "OPT Application Window Opens",
      date: optWindowOpens(gradDate),
      showCondition: () => true,
    },
    {
      label: "Recommended Filing Date",
      date: recommendedFilingDate(gradDate),
      showCondition: () => true,
    },
    {
      label: "OPT Application Deadline",
      date: optDeadline(gradDate),
      showCondition: () => true,
    },
    {
      label: "OPT Start Date",
      date: optStartDate(gradDate),
      showCondition: () => true,
    },
    {
      label: "STEM OPT Extension Window",
      date: stemOptExtensionWindow(gradDate),
      showCondition: (p) => p.is_stem,
    },
    {
      label: "H-1B Lottery Registration",
      date: nextH1BLotteryRegistration(gradDate),
      showCondition: (p) => p.career_goal === "employer" || p.has_offer,
    },
    {
      label: "H-1B Start Date",
      date: nextH1BStartDate(gradDate),
      showCondition: (p) => p.career_goal === "employer" || p.has_offer,
    },
  ];

  return allMilestones
    .filter((m) => m.showCondition(profile))
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}
