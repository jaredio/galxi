import type { CanvasGroup, GroupLink, GroupType, NetworkLink, NetworkNode, NodeType } from '../types/graph';

export type CanvasData = {
  nodes: NetworkNode[];
  links: NetworkLink[];
  groups: CanvasGroup[];
  groupLinks: GroupLink[];
};

export type DashboardData = {
  totals: {
    nodes: number;
    groups: number;
    connections: number;
    nodeLinks: number;
    groupLinks: number;
    activeNodes: number;
    inactiveNodes: number;
    unknownNodes: number;
  };
  nodeTypeBreakdown: Array<{ type: NodeType; count: number }>;
  groupTypeBreakdown: Array<{ type: GroupType; count: number }>;
};

const normalizeStatus = (value: string | undefined) => value?.trim().toLowerCase() ?? '';

const ACTIVE_STATES = new Set([
  'running',
  'active',
  'online',
  'available',
  'connected',
  'healthy',
  'ready',
  'up',
  'enabled',
]);

const INACTIVE_STATES = new Set([
  'stopped',
  'offline',
  'disconnected',
  'failed',
  'error',
  'inactive',
  'down',
  'disabled',
  'deallocated',
