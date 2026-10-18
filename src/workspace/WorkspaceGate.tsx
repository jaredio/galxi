import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import {
  createWorkspace,
  getLastWorkspaceId,
  loadWorkspaces,
  persistImportedGraph,
  setLastWorkspaceId,
  updateWorkspaceMeta,
  type WorkspaceMeta,
} from './workspaceStore';
import type { GraphData } from '../lib/persistence';
import { logger } from '../lib/logger';

type WorkspaceGateProps = {
  children: (workspace: WorkspaceMeta) => ReactNode;
};

const parseGraphFile = async (file: File): Promise<GraphData> => {
  const text = await file.text();
  const parsed = JSON.parse(text) as GraphData;
  if (
    !parsed ||
    !Array.isArray((parsed as GraphData).nodes) ||
    !Array.isArray((parsed as GraphData).links) ||
    typeof parsed.version !== 'number'
  ) {
    throw new Error('File is not a valid Galxi export.');
  }
  return parsed;
};

export const WorkspaceGate = ({ children }: WorkspaceGateProps) => {
  const [workspaces, setWorkspaces] = useState<WorkspaceMeta[]>([]);
  const [activeWorkspace, setActiveWorkspace] = useState<WorkspaceMeta | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const existing = loadWorkspaces();
    setWorkspaces(existing);
    const lastId = getLastWorkspaceId();
    const match = existing.find((ws) => ws.id === lastId);
    if (match) {
      setActiveWorkspace(match);
    }
  }, []);

  const sortedWorkspaces = useMemo(
    () =>
