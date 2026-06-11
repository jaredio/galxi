import { useCallback, useState } from 'react';
import type { MutableRefObject } from 'react';

import { makeGroupLinkKey, makeLinkKey } from '../lib/graph-utils';
import type {
  CanvasGroup,
  GroupLink,
  GroupPositionMap,
  NetworkLink,
  NodePositionMap,
  SimulationNode,
} from '../types/graph';
import type {
  ConnectionDraft,
  ConnectionFormState,
  ContextMenuState,
  GroupFormState,
  NodeFormState,
} from '../types/appState';

type Updater<T> = (current: T) => T;

type UseGraphOrchestrationOptions = {
  links: NetworkLink[];
  groupLinks: GroupLink[];
  setLinks: (updater: Updater<NetworkLink[]>) => void;
  setGroupLinks: (updater: Updater<GroupLink[]>) => void;
  collapsePanel: () => void;
  setConnectionForm: React.Dispatch<React.SetStateAction<ConnectionFormState | null>>;
  setNodeForm: React.Dispatch<React.SetStateAction<NodeFormState | null>>;
  setGroupForm: React.Dispatch<React.SetStateAction<GroupFormState | null>>;
  showUtilityToast: (message: string) => void;
  openProfileWindow: (kind: 'node' | 'group', resourceId: string) => void;
  nodePositionsRef: MutableRefObject<NodePositionMap>;
  groupPositionsRef: MutableRefObject<GroupPositionMap>;
  lastSyncedConnectionRef: MutableRefObject<{
    kind: 'node' | 'group';
    key: string;
    relation: string;
  } | null>;
};

export const useGraphOrchestration = ({
  links,
  groupLinks,
  setLinks,
  setGroupLinks,
  collapsePanel,
  setConnectionForm,
  setNodeForm,
  setGroupForm,
  showUtilityToast,
  openProfileWindow,
  nodePositionsRef,
  groupPositionsRef,
  lastSyncedConnectionRef,
}: UseGraphOrchestrationOptions) => {
  const [connectionDraft, setConnectionDraft] = useState<ConnectionDraft | null>(null);
  const [connectionBuilderMode, setConnectionBuilderMode] = useState(false);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [hoveredEdgeKey, setHoveredEdgeKey] = useState<string | null>(null);
  const [hoveredGroupLinkKey, setHoveredGroupLinkKey] = useState<string | null>(null);
  const [hoveredGroupId, setHoveredGroupId] = useState<string | null>(null);
