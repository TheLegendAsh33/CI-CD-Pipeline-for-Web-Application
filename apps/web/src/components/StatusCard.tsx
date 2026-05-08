import type { ServiceStatus } from "../lib/api";

type StatusCardProps = {
  status: ServiceStatus | null;
  error: string | null;
  isLoading: boolean;
  onRefresh: () => void;
};

export function StatusCard({ status, error, isLoading, onRefresh }: StatusCardProps) {
  return (
    <section className="status-card">
      <div className="status-card__header">
        <div>
          <p className="eyebrow">Live system view</p>
          <h2>Application status</h2>
        </div>
        <button className="refresh-button" onClick={onRefresh} type="button">
          Refresh
        </button>
      </div>

      {isLoading ? <p className="status-state">Loading service telemetry...</p> : null}
      {error ? <p className="status-state status-state--error">{error}</p> : null}

      {status ? (
        <dl className="status-grid">
          <div>
            <dt>Environment</dt>
            <dd>{status.environment}</dd>
          </div>
          <div>
            <dt>Version</dt>
            <dd>{status.version}</dd>
          </div>
          <div>
            <dt>Uptime</dt>
            <dd>{status.uptimeSeconds}s</dd>
          </div>
          <div>
            <dt>Heap used</dt>
            <dd>{status.memoryUsageMb} MB</dd>
          </div>
          <div>
            <dt>Readiness</dt>
            <dd>{status.readiness}</dd>
          </div>
          <div>
            <dt>Timestamp</dt>
            <dd>{new Date(status.timestamp).toLocaleString()}</dd>
          </div>
        </dl>
      ) : null}

      {status ? (
        <div className="capabilities">
          {status.capabilities.map((capability) => (
            <span className="capability-tag" key={capability}>
              {capability}
            </span>
          ))}
        </div>
      ) : null}
    </section>
  );
}

