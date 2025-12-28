export default function Home() {
  return (
    <main className="px-10 py-16 space-y-24">
      
      {/* HERO SECTION */}
      <section className="max-w-4xl">
        <h1 className="text-5xl font-bold leading-tight">
          AI-Native SEO for the AI-First Search Era
        </h1>
        <p className="mt-6 text-lg text-gray-600">
          Kasparro helps brands understand and improve how they appear
          across ChatGPT, Gemini, and AI-powered search engines.
        </p>
        <button className="mt-8 px-6 py-3 bg-black text-white rounded-md">
          Run AI-SEO Audit
        </button>
      </section>

      {/* WHY AI SEO */}
      <section className="max-w-4xl">
        <h2 className="text-2xl font-semibold">Why AI-SEO is Different</h2>
        <p className="mt-4 text-gray-600">
          Traditional SEO optimizes for links and keywords.
          AI-SEO optimizes for context, entities, trust, and reasoning.
        </p>
      </section>

      {/* CORE MODULES */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Core Audit Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            "AI Visibility",
            "Trust & EEAT",
            "Entity Coverage",
            "Non-Branded Keywords",
            "Content Gaps",
            "Source Authority",
            "Competitive Positioning"
          ].map((module) => (
            <div
              key={module}
              className="border rounded-lg p-4 text-gray-700"
            >
              {module}
            </div>
          ))}
        </div>
      </section>

      {/* PIPELINE */}
      <section className="max-w-4xl">
        <h2 className="text-2xl font-semibold">How Kasparro Works</h2>
        <p className="mt-4 text-gray-600">
          Brand Inputs → Context Assembly → AI Audit Modules → Actionable Insights
        </p>
      </section>

    </main>
  );
}