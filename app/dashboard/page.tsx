import dashboard from '@/data/dashboard.json';

export default function DashboardPage() {
  return (
    <main className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">{dashboard.brand}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Metric title="AI Visibility Score" value={dashboard.metrics.aiVisibility} />
        <Metric title="Trust / EEAT Score" value={dashboard.metrics.trustEEAT} />
        <Metric
          title="Non-Branded Keyword Coverage"
          value={dashboard.metrics.nonBrandedCoverage}
        />
        <Metric title="Last Audit" value={dashboard.lastAudit} />
      </div>
    </main>
  );
}

function Metric({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="border rounded-lg p-4">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold">{value}</p>
    </div>
  );
}
