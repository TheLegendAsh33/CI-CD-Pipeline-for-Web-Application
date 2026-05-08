import { useState } from "react";

import { StatusCard } from "./components/StatusCard";
import { useStatus } from "./hooks/useStatus";
import { releaseInfo } from "./lib/api";

const capabilityItems = [
  "Reusable GitHub Actions workflows",
  "Docker multi-stage builds for API and web",
  "AWS ECS blue/green-ready deployment strategy",
  "Trivy, gitleaks, npm audit, and CodeQL security checks"
];

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const { data, error, isLoading } = useStatus(refreshKey);

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="eyebrow">Modern DevOps Portfolio Project</p>
        <h1>Ship a web application through a complete CI/CD pipeline.</h1>
        <p className="hero-copy">
          This demo pairs a React frontend with a Node.js API, wraps both in optimized
          containers, and promotes changes to AWS ECS with GitHub Actions and security gates.
        </p>

        <div className="release-strip">
          <span>Frontend build: {releaseInfo.version}</span>
          <span>Target environment: {releaseInfo.environment}</span>
        </div>

        <div className="feature-grid">
          {capabilityItems.map((item) => (
            <article className="feature-card" key={item}>
              <h2>{item}</h2>
            </article>
          ))}
        </div>
      </section>

      <StatusCard
        error={error}
        isLoading={isLoading}
        onRefresh={() => setRefreshKey((value) => value + 1)}
        status={data}
      />
    </main>
  );
}

