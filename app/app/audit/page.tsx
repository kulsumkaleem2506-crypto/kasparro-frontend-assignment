'use client';

import { useState } from 'react';
import modules from '@/data/audit-data/modules.json';

export default function AuditPage() {
  const [selected, setSelected] = useState(modules[0]);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 border-r p-4">
        <h2 className="font-semibold mb-4">Audit Modules</h2>

        {modules.map((module) => (
          <button
            key={module.id}
            onClick={() => setSelected(module)}
            className={`block w-full text-left p-2 mb-2 rounded ${
              selected.id === module.id
                ? 'bg-black text-white'
                : 'hover:bg-gray-100'
            }`}
          >
            {module.name}
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 space-y-4">
        <h1 className="text-2xl font-bold">{selected.name}</h1>
        <p className="text-lg">Score: {selected.score}</p>

        <section>
          <h3 className="font-semibold">Insights</h3>
          <ul className="list-disc ml-6">
            {selected.insights.map((i, idx) => (
              <li key={idx}>{i}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="font-semibold">Issues</h3>
          <ul className="list-disc ml-6">
            {selected.issues.map((i, idx) => (
              <li key={idx}>{i}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="font-semibold">Recommendations</h3>
          <ul className="list-disc ml-6">
            {selected.recommendations.map((r, idx) => (
              <li key={idx}>{r}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
