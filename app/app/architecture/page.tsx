export default function ArchitecturePage() {
  return (
    <main className="p-6 max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold">System Architecture</h1>

      <section>
        <h2 className="font-semibold">Input Layer</h2>
        <p>Brand website, content corpus, metadata</p>
      </section>

      <section>
        <h2 className="font-semibold">Context Pack</h2>
        <p>
          Normalizes entities, trust signals, and content into AI-readable context.
        </p>
      </section>

      <section>
        <h2 className="font-semibold">Audit Modules</h2>
        <ul className="list-disc ml-6">
          <li>AI Visibility</li>
          <li>Trust & EEAT</li>
          <li>Non-Branded Coverage</li>
          <li>Entity Strength</li>
          <li>Content Structure</li>
          <li>Technical AI Readiness</li>
          <li>Citation & Authority</li>
        </ul>
      </section>

      <section>
        <h2 className="font-semibold">Output</h2>
        <p>Scores, insights, issues, and recommendations</p>
      </section>
    </main>
  );
}
