export default function PlatformPage() {
  return (
    <main className="px-10 py-16 space-y-20 max-w-5xl">

      {/* PAGE TITLE */}
      <section>
        <h1 className="text-4xl font-bold">
          Kasparro Platform Overview
        </h1>
        <p className="mt-4 text-gray-600">
          A system designed to audit and optimize brand visibility
          across AI-first search engines.
        </p>
      </section>

      {/* PIPELINE */}
      <section>
        <h2 className="text-2xl font-semibold">Audit Pipeline</h2>
        <p className="mt-4 text-gray-600">
          Brand Inputs → Context Assembly → AI Audit Modules → Outputs
        </p>
      </section>

      {/* INPUT DATA */}
      <section>
        <h2 className="text-2xl font-semibold">
          What Data Kasparro Consumes
        </h2>
        <ul className="mt-4 list-disc list-inside text-gray-600 space-y-2">
          <li>Brand website and content</li>
          <li>Knowledge graph entities</li>
          <li>AI search responses</li>
          <li>Competitor mentions</li>
        </ul>
      </section>

      {/* OUTPUT DATA */}
      <section>
        <h2 className="text-2xl font-semibold">
          What Brands Receive
        </h2>
        <ul className="mt-4 list-disc list-inside text-gray-600 space-y-2">
          <li>AI Visibility score</li>
          <li>Trust & EEAT insights</li>
          <li>Content gaps</li>
          <li>Actionable recommendations</li>
        </ul>
      </section>

      {/* DIFFERENTIATION */}
      <section>
        <h2 className="text-2xl font-semibold">
          How Kasparro Differs from Traditional SEO Tools
        </h2>
        <p className="mt-4 text-gray-600">
          Traditional SEO tools focus on rankings and links.
          Kasparro focuses on how AI systems understand, cite,
          and reason about your brand.
        </p>
      </section>

    </main>
  );
}