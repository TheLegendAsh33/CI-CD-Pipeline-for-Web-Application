export type ServiceStatus = {
  status: "ok";
  readiness: "ready";
  environment: string;
  version: string;
  uptimeSeconds: number;
  timestamp: string;
  memoryUsageMb: number;
  capabilities: string[];
};

const baseUrl = (import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000").replace(/\/$/, "");

export const releaseInfo = {
  version: import.meta.env.VITE_APP_VERSION ?? "local",
  environment: import.meta.env.VITE_APP_ENVIRONMENT ?? import.meta.env.MODE
};

export async function fetchStatus(): Promise<ServiceStatus> {
  const response = await fetch(`${baseUrl}/api/status`, {
    headers: {
      Accept: "application/json"
    }
  });

  if (!response.ok) {
    throw new Error(`Unable to load status: ${response.status}`);
  }

  return (await response.json()) as ServiceStatus;
}

