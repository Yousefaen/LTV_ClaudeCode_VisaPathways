export type VisaStatus = "F-1 Student" | "On OPT" | "On STEM OPT" | "H-1B Pending";
export type DegreeLevel = "Bachelors" | "Masters" | "PhD";
export type CareerGoal = "employer" | "startup" | "undecided";
export type ChecklistStatus = "NOT_STARTED" | "IN_PROGRESS" | "DONE";
export type Phase = 1 | 2 | 3;

export interface UserProfile {
  id: string;
  visa_status: VisaStatus;
  graduation_date: string; // ISO date string
  degree_level: DegreeLevel;
  is_stem: boolean;
  has_offer: boolean;
  career_goal: CareerGoal;
  created_at?: string;
  updated_at?: string;
}

export interface ChecklistProgress {
  id: string;
  user_id: string;
  item_key: string;
  status: ChecklistStatus;
  updated_at?: string;
}

export interface ChecklistItemConfig {
  key: string;
  title: string;
  description: string;
  phase: Phase;
  deadlineCalc: (graduationDate: Date) => Date | null;
  deadlineLabel: string;
  govLink: string;
  showCondition: (profile: UserProfile) => boolean;
}

export interface TimelineMilestone {
  label: string;
  date: Date;
  showCondition: (profile: UserProfile) => boolean;
}

export interface DecisionCard {
  title: string;
  points: string[];
  bottomLine: string;
  showCondition: (profile: UserProfile) => boolean;
}
