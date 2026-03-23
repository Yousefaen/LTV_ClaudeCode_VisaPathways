import Link from "next/link";

const valueProps = [
  {
    title: "Personalized Timeline",
    description:
      "See key dates and deadlines calculated from your graduation date — OPT windows, STEM extension deadlines, and H-1B milestones.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
  },
  {
    title: "Step-by-Step Checklist",
    description:
      "Track every action item — from your DSO meeting to filing I-765 to H-1B registration — with direct links to official guidance.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Key Decision Guidance",
    description:
      "Understand critical choices like STEM OPT vs. direct H-1B, when to start sponsorship conversations, and founder visa paths.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-navy text-white">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <span className="text-lg font-semibold tracking-tight">Visa Pathways</span>
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-navy text-white pb-20 pt-16">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Navigate your path from F-1 to work authorization
              <span className="text-blue-300"> — step by step.</span>
            </h1>
            <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
              Personalized timelines, actionable checklists, and AI-powered guidance
              for international students navigating US immigration pathways.
            </p>
            <Link
              href="/onboarding"
              className="inline-block bg-white text-navy font-semibold px-8 py-3.5 rounded-lg text-lg hover:bg-blue-50 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 -mt-10">
          <div className="grid md:grid-cols-3 gap-6">
            {valueProps.map((prop) => (
              <div
                key={prop.title}
                className="bg-white rounded-xl shadow-lg border border-gray-100 p-8"
              >
                <div className="text-navy mb-4">{prop.icon}</div>
                <h3 className="text-lg font-semibold text-navy mb-2">{prop.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{prop.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-gray-50 border-t border-gray-200 mt-20">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <p className="text-xs text-gray-500 leading-relaxed text-center max-w-3xl mx-auto">
            This tool provides general guidance only and does not constitute legal advice.
            Immigration law is complex and changes frequently. Consult a qualified
            immigration attorney for advice on your specific situation.
          </p>
        </div>
      </footer>
    </div>
  );
}
