import { useCallback, useEffect, useRef } from 'react';
import type { Dispatch, MouseEvent as ReactMouseEvent, MutableRefObject, SetStateAction } from 'react';
import type { ZoomTransform } from 'd3';
import * as d3 from 'd3';

import { useGraphOrchestration } from '../../hooks/useGraphOrchestration';
import { useForceGraph } from '../../hooks/useForceGraph';
import { makeEdgeKey } from '../../lib/graph-utils';
import type {
  ConnectionDraft,
  ConnectionFormState,
  ContextMenuState,
  GroupFormState,
  NodeFormState,
} from '../../types/appState';
import type {
  CanvasGroup,
  GroupLink,
  GroupPositionMap,
  NetworkLink,
  NetworkNode,
  NodePositionMap,
} from '../../types/graph';

type AttachFn<T> = (fn: Dispatch<SetStateAction<T>>) => void;

type UseCanvasInteractionsArgs = {
  nodes: NetworkNode[];
  links: NetworkLink[];
  groupLinks: GroupLink[];
  groups: CanvasGroup[];
  setLinks: (updater: (prev: NetworkLink[]) => NetworkLink[]) => void;
  setGroupLinks: (updater: (prev: GroupLink[]) => GroupLink[]) => void;
  collapsePanel: () => void;
  setConnectionForm: Dispatch<SetStateAction<ConnectionFormState | null>>;
  setNodeForm: Dispatch<SetStateAction<NodeFormState | null>>;
  setGroupForm: Dispatch<SetStateAction<GroupFormState | null>>;
  showUtilityToast: (message: string) => void;
  openProfileWindow: (
    kind: 'node' | 'group',
    resourceId: string,
    options?: { startEditing?: boolean }
  ) => void;
  nodePositionsRef: MutableRefObject<NodePositionMap>;
  groupPositionsRef: MutableRefObject<GroupPositionMap>;
  lastSyncedConnectionRef: MutableRefObject<{
    kind: ConnectionFormState['kind'];
    key: string;
    relation: string;
  } | null>;
  assignNodeToGroupByPosition: (nodeId: string, position?: { x: number; y: number }) => void;
  publishLayoutChange: () => void;
  isCanvasView: boolean;
  handleGroupMove: (groupId: string, position: { x: number; y: number }) => void;
  handleGroupResize: (
    groupId: string,
    geometry: { x: number; y: number; width: number; height: number }
