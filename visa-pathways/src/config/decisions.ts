import { DecisionCard, UserProfile } from "@/lib/types";

export const decisionCards: DecisionCard[] = [
  {
    title: "STEM OPT Extension vs. Direct H-1B",
    points: [
      "Pro STEM OPT: Extends your work authorization by 24 months, giving you up to 3 H-1B lottery attempts instead of 1 — significantly reducing the risk of losing work authorization.",
      "Pro Direct H-1B: Fewer filing requirements and no need for I-983 Training Plan, but if you're not selected in the lottery, you face a hard deadline to leave or change status.",
      "Keep in mind: STEM OPT requires your employer to be enrolled in E-Verify and you must work in a position directly related to your STEM degree.",
    ],
    bottomLine:
      "Almost always apply for the STEM OPT extension if eligible. The additional lottery attempts dramatically improve your odds of eventually securing H-1B status.",
    showCondition: (p: UserProfile) => p.is_stem,
  },
  {
    title: "When to Start H-1B Conversations",
    points: [
      "Many companies need 3–6 months of internal legal review, budget approval, and coordination with outside immigration counsel before they can sponsor an H-1B.",
      "Raise the topic with your manager or HR within your first 90 days on the job. Frame it as planning ahead, not making demands.",
      "Starting the conversation in January for a March lottery registration may already be too late at some larger firms with multi-level approval processes.",
    ],
    bottomLine:
      "Start early and be proactive. The earlier your employer begins the process, the less likely you'll hit internal bureaucratic delays.",
    showCondition: (p: UserProfile) => p.career_goal === "employer",
  },
  {
    title: "Starting a Company on OPT",
    points: [
      "On standard OPT: Self-employment is allowed if the work is directly related to your field of study. You must be actively engaged in the business — passive ownership alone doesn't count.",
      "On STEM OPT: Your business must be enrolled in E-Verify, and you need a qualified supervisor to complete the I-983 Training Plan. This can be complex for a solo founder.",
      "O-1A (Extraordinary Ability) visa is the longer-term founder-friendly path, but it requires evidence of extraordinary ability such as publications, awards, or significant contributions to your field.",
    ],
    bottomLine:
      "Entrepreneurship on OPT is possible but has significant constraints. Consult an immigration attorney experienced with startup founders before making major business decisions.",
    showCondition: (p: UserProfile) => p.career_goal === "startup",
  },
];

export function getVisibleDecisions(profile: UserProfile): DecisionCard[] {
  return decisionCards.filter((card) => card.showCondition(profile));
}
