"use client";

const comingSoonPaths = [
  {
    title: "O-1 Extraordinary Ability",
    description: "For individuals with extraordinary ability or achievement in their field.",
  },
  {
    title: "Startup & Entrepreneur Visas",
    description: "E-2 Treaty Investor, L-1 Intracompany Transfer, International Entrepreneur Rule.",
  },
  {
    title: "CPT (Curricular Practical Training)",
    description: "Pre-completion practical training as part of your academic curriculum.",
  },
];

export default function ComingSoon() {
  return (
    <div>
      <h2 className="text-lg font-semibold text-navy mb-4">More Pathways</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {comingSoonPaths.map((path) => (
          <div
            key={path.title}
            className="border border-gray-200 rounded-xl p-6 opacity-50"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-gray-600">{path.title}</h3>
              <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                Coming Soon
              </span>
            </div>
            <p className="text-xs text-gray-500">{path.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
