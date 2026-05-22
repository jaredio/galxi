import { useCallback, useEffect, useRef, useState } from 'react';
import type { MutableRefObject } from 'react';

import type {
  CanvasGroup,
  GroupLink,
  GroupPositionMap,
  NetworkLink,
  NetworkNode,
  NodePositionMap,
} from '../types/graph';
import { debounce, loadGraph, saveGraph, type GraphData } from '../lib/persistence';
import { logger } from '../lib/logger';

type PersistencePayload = {
  nodes: NetworkNode[];
  links: NetworkLink[];
  groups: CanvasGroup[];
  groupLinks: GroupLink[];
};

type UseGraphPersistenceOptions = PersistencePayload & {
  nodePositionsRef: MutableRefObject<NodePositionMap>;
  groupPositionsRef: MutableRefObject<GroupPositionMap>;
  replaceGraph: (payload: PersistencePayload) => void;
  notify?: (message: string) => void;
  onRestore?: (data: GraphData) => void;
};

export const useGraphPersistence = ({
  nodes,
  links,
  groups,
  groupLinks,
  nodePositionsRef,
  groupPositionsRef,
  replaceGraph,
  notify,
  onRestore,
}: UseGraphPersistenceOptions) => {
  const [ready, setReady] = useState(false);
  const autosaveCallbackRef = useRef<
    | null
    | ((payload: {
        nodes: NetworkNode[];
        links: NetworkLink[];
        groups: CanvasGroup[];
        groupLinks: GroupLink[];
        nodePositions: NodePositionMap;
        groupPositions: GroupPositionMap;
      }) => void)
  >(null);
  const autosaveErrorRef = useRef(false);

  const handleRestore = useCallback(
    (data: GraphData) => {
      replaceGraph({
        nodes: data.nodes,
        links: data.links,
        groups: data.groups,
        groupLinks: data.groupLinks,
      });
