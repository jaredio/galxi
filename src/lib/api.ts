const API_BASE = import.meta.env?.VITE_API_BASE ?? 'http://localhost:4000';

type FetchOptions = {
  method?: string;
  body?: unknown;
};

const request = async <T>(path: string, options: FetchOptions = {}): Promise<T> => {
  const response = await fetch(`${API_BASE}${path}`, {
    method: options.method ?? 'GET',
    headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }
  return (await response.json()) as T;
};

export type ApiUser = { id: string; name: string; createdAt: string };
export type ApiWorkspaceMeta = { id: string; name: string; createdAt: string; updatedAt: string };

export type ApiNode = {
  id: string;
  type: string;
  label: string;
  x?: number;
  y?: number;
  groupId?: string | null;
  profile?: unknown;
};

export type ApiGroup = {
  id: string;
