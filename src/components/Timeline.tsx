"use client";

import { UserProfile } from "@/lib/types";
import { getTimelineMilestones, formatDate, getDeadlineColor } from "@/lib/deadlines";

interface Props {
  profile: UserProfile;
}

export default function Timeline({ profile }: Props) {
  const milestones = getTimelineMilestones(profile);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (milestones.length === 0) return null;

  const minDate = milestones[0].date.getTime();
  const maxDate = milestones[milestones.length - 1].date.getTime();
  const range = maxDate - minDate || 1;

  const getPosition = (date: Date) => {
    const pos = ((date.getTime() - minDate) / range) * 100;
    return Math.max(2, Math.min(98, pos));
  };

  const todayPos = getPosition(today);
  const showToday = today.getTime() >= minDate - 30 * 86400000 && today.getTime() <= maxDate + 30 * 86400000;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-lg font-semibold text-navy mb-6">Your Timeline</h2>

      <div className="relative overflow-x-auto pb-4">
        <div className="min-w-[700px]">
          {/* Track */}
          <div className="relative h-2 bg-gray-200 rounded-full mx-4">
            {showToday && (
              <div
                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-navy rounded-full border-2 border-white shadow z-10"
                style={{ left: `${todayPos}%`, transform: `translateX(-50%) translateY(-50%)` }}
              />
            )}
          </div>

          {/* Milestones */}
          <div className="relative mt-4 mx-4" style={{ minHeight: "120px" }}>
            {milestones.map((m, i) => {
              const color = getDeadlineColor(m.date);
              const left = getPosition(m.date);
              const isOdd = i % 2 === 0;

              return (
                <div
                  key={m.label}
                  className="absolute flex flex-col items-center"
                  style={{ left: `${left}%`, transform: "translateX(-50%)", top: isOdd ? "0" : "60px" }}
                >
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      color === "red"
                        ? "bg-red-500"
                        : color === "orange"
                        ? "bg-orange-500"
                        : "bg-navy"
                    }`}
                  />
                  <div className="mt-1 text-center whitespace-nowrap">
                    <p
                      className={`text-xs font-medium ${
                        color === "red"
                          ? "text-red-600"
                          : color === "orange"
                          ? "text-orange-600"
                          : "text-gray-700"
                      }`}
                    >
                      {formatDate(m.date)}
                    </p>
                    <p className="text-[10px] text-gray-500 max-w-[120px] leading-tight mt-0.5">
                      {m.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Today label */}
          {showToday && (
            <div
              className="absolute mx-4 text-[10px] font-medium text-navy"
              style={{ left: `${todayPos}%`, transform: "translateX(-50%)", top: "0" }}
            >
              Today
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4 mt-4 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-navy inline-block" /> Upcoming
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-orange-500 inline-block" /> Within 30 days
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-red-500 inline-block" /> Past due
        </span>
      </div>
    </div>
  );
}
