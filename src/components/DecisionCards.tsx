"use client";

import { UserProfile } from "@/lib/types";
import { getVisibleDecisions } from "@/config/decisions";

interface Props {
  profile: UserProfile;
}

export default function DecisionCards({ profile }: Props) {
  const cards = getVisibleDecisions(profile);

  if (cards.length === 0) return null;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-navy">Key Decision Points</h2>
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-accent-blue border border-blue-200 rounded-xl p-6"
        >
          <h3 className="font-semibold text-navy mb-3">{card.title}</h3>
          <ul className="space-y-2 mb-4">
            {card.points.map((point, i) => (
              <li key={i} className="text-sm text-gray-700 leading-relaxed flex gap-2">
                <span className="text-navy mt-0.5 shrink-0">&#8226;</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="bg-white/60 rounded-lg p-3">
            <p className="text-sm font-medium text-navy">
              Bottom line: {card.bottomLine}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
