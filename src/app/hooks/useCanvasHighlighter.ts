import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import * as d3 from 'd3';

import {
  NODE_ACTIVE_RADIUS,
  NODE_BASE_RADIUS,
  NODE_HOVER_RADIUS,
  LABEL_OFFSET,
  LINK_SOURCE_PADDING,
  LINK_TARGET_PADDING,
  LINK_BASE_WIDTH,
} from '../../constants/graph';
import { accent, edgeBase, textPrimary, textSecondary } from '../../constants/theme';
import {
  linkTouchesNode,
  makeEdgeKey,
  resolveAxis,
  resolveId,
  shortenSegment,
} from '../../lib/graph-utils';
import type {
  NetworkLink,
  NetworkNode,
  SimulationLink,
  SimulationNode,
} from '../../types/graph';

type SelectionRef<T> = MutableRefObject<d3.Selection<any, T, any, unknown> | null>;

type UseCanvasHighlighterArgs = {
  nodeSelectionRef: SelectionRef<SimulationNode>;
  linkSelectionRef: SelectionRef<SimulationLink>;
  linkLabelSelectionRef: SelectionRef<SimulationLink>;
  activeNodeId: string | null;
  hoveredNodeId: string | null;
  hoveredEdgeKey: string | null;
  nodes: NetworkNode[];
  links: NetworkLink[];
};

export const useCanvasHighlighter = ({
  nodeSelectionRef,
  linkSelectionRef,
  linkLabelSelectionRef,
  activeNodeId,
  hoveredNodeId,
  hoveredEdgeKey,
  nodes,
  links,
