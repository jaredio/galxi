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
