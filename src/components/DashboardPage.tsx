import { useEffect, useMemo, useState } from 'react';
import type { ReactElement } from 'react';

import { getGroupIcon } from '../constants/groupIcons';
import { groupTypeLabelMap } from '../constants/groupLabels';
import { getNodeIcon } from '../constants/nodeIcons';
import { nodeTypeLabelMap } from '../constants/nodeTypeLabels';
import type { DashboardData } from '../lib/dashboardData';
import type { CanvasGroup, GroupLink, GroupType, NetworkLink, NetworkNode, NodeType } from '../types/graph';

import { EyeIcon } from './icons';

export type DashboardEntity =
  | {
      kind: 'node';
      id: string;
    }
  | {
      kind: 'group';
      id: string;
    };

type DashboardPageProps = {
  data: DashboardData;
  nodes: NetworkNode[];
  groups: CanvasGroup[];
  links: NetworkLink[];
  groupLinks: GroupLink[];
  onFocusOnCanvas: (entity: DashboardEntity) => void;
};

type GroupTreeNode = {
  group: CanvasGroup;
  children: GroupTreeNode[];
  nodes: NetworkNode[];
};

type StatusTone = 'success' | 'warning' | 'danger' | 'neutral';

type NodeInsight = {
  kind: 'node';
  title: string;
  typeLabel: string;
  status: string;
  tone: StatusTone;
  group?: CanvasGroup;
  inbound: Array<{ id: string; label: string; relation: string }>;
  outbound: Array<{ id: string; label: string; relation: string }>;
  peers: NetworkNode[];
};

type GroupInsight = {
  kind: 'group';
  title: string;
  typeLabel: string;
  status: string;
  tone: StatusTone;
  parent?: CanvasGroup;
  childNodes: NetworkNode[];
  childGroups: CanvasGroup[];
  inbound: Array<{ id: string; label: string; relation: string }>;
  outbound: Array<{ id: string; label: string; relation: string }>;
};

type RelationshipInsight = NodeInsight | GroupInsight;

const trackedNodeTypes: NodeType[] = ['vm', 'firewall', 'storage', 'database', 'gateway'];
const orderedGroupTypes: GroupType[] = ['virtualNetwork', 'subnet', 'logicalGroup'];
type NodeMetricRow = { type: NodeType; count: number; label?: string };

const toTitleCase = (value: string) =>
  value
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

const formatNodeTypeLabel = (type: NodeType) => nodeTypeLabelMap[type] ?? toTitleCase(type);

const getStatusLabel = (value?: string) => (value?.trim().length ? value.trim() : 'Unknown');

const resolveStatusTone = (status: string): StatusTone => {
  const normalized = status.trim().toLowerCase();
  if (
    ['running', 'online', 'active', 'available', 'healthy', 'ready', 'connected'].some((token) =>
      normalized.includes(token)
    )
  ) {
    return 'success';
  }
  if (['degraded', 'pending', 'initializing', 'warming'].some((token) => normalized.includes(token))) {
    return 'warning';
  }
  if (['failed', 'error', 'offline', 'stopped', 'down', 'blocked'].some((token) => normalized.includes(token))) {
    return 'danger';
  }
  return 'neutral';
};

const formatPercent = (value: number, total: number) => {
  if (total === 0) {
    return '0%';
  }
  return `${Math.round((value / total) * 100)}%`;
};

export const DashboardPage = ({
  data,
  nodes,
  groups,
  links,
  groupLinks,
  onFocusOnCanvas,
}: DashboardPageProps) => {
  const [selection, setSelection] = useState<DashboardEntity | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  const nodeLookup = useMemo(() => new Map(nodes.map((node) => [node.id, node])), [nodes]);
  const groupLookup = useMemo(() => new Map(groups.map((group) => [group.id, group])), [groups]);

  useEffect(() => {
    setExpandedGroups((prev) => {
      let changed = false;
      const next: Record<string, boolean> = {};
      groups.forEach((group) => {
        const existing = prev[group.id];
        if (existing === undefined) {
          next[group.id] = !group.parentGroupId;
          changed = true;
        } else {
          next[group.id] = existing;
        }
      });
      if (Object.keys(prev).length !== Object.keys(next).length) {
        changed = true;
      }
      return changed ? next : prev;
    });
  }, [groups]);

  useEffect(() => {
    if (selection) {
      const exists =
        (selection.kind === 'node' && nodeLookup.has(selection.id)) ||
        (selection.kind === 'group' && groupLookup.has(selection.id));
      if (exists) {
        return;
      }
    }
    if (nodes.length > 0) {
      setSelection({ kind: 'node', id: nodes[0].id });
    } else if (groups.length > 0) {
      setSelection({ kind: 'group', id: groups[0].id });
    } else {
      setSelection(null);
    }
  }, [selection, nodes, groups, nodeLookup, groupLookup]);

  const nodeLinkMap = useMemo(() => {
    const map = new Map<string, { inbound: NetworkLink[]; outbound: NetworkLink[] }>();
    nodes.forEach((node) => {
      map.set(node.id, { inbound: [], outbound: [] });
    });
    links.forEach((link) => {
      if (!map.has(link.source)) {
        map.set(link.source, { inbound: [], outbound: [] });
      }
      if (!map.has(link.target)) {
        map.set(link.target, { inbound: [], outbound: [] });
      }
      map.get(link.source)!.outbound.push(link);
      map.get(link.target)!.inbound.push(link);
    });
    return map;
  }, [nodes, links]);

  const groupLinkMap = useMemo(() => {
    const map = new Map<string, { inbound: GroupLink[]; outbound: GroupLink[] }>();
    groups.forEach((group) => {
      map.set(group.id, { inbound: [], outbound: [] });
    });
    groupLinks.forEach((link) => {
      if (!map.has(link.sourceGroupId)) {
        map.set(link.sourceGroupId, { inbound: [], outbound: [] });
      }
      if (!map.has(link.targetGroupId)) {
        map.set(link.targetGroupId, { inbound: [], outbound: [] });
      }
      map.get(link.sourceGroupId)!.outbound.push(link);
      map.get(link.targetGroupId)!.inbound.push(link);
    });
    return map;
  }, [groups, groupLinks]);

  const nodesByGroupId = useMemo(() => {
