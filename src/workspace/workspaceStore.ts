import { saveGraph, type GraphData } from '../lib/persistence';
import { saveThemeForWorkspace } from '../lib/themePersistence';

export type WorkspaceMeta = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  lastOpenedAt: string;
};

const WORKSPACES_KEY = 'galxi-workspaces';
const LAST_WORKSPACE_KEY = 'galxi-last-workspace';

const readJson = <T>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(fallback) && Array.isArray(parsed)) {
      return parsed as T;
    }
    return parsed as T;
  } catch {
    return fallback;
  }
};

const writeJson = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
};

const randomId = () =>
  typeof crypto?.randomUUID === 'function'
    ? crypto.randomUUID()
    : `workspace-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const loadWorkspaces = (): WorkspaceMeta[] => readJson<WorkspaceMeta[]>(WORKSPACES_KEY, []);

export const saveWorkspaces = (workspaces: WorkspaceMeta[]) =>
  writeJson(WORKSPACES_KEY, workspaces);

