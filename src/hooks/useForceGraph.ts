import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import * as d3 from 'd3';
import type { D3DragEvent, ZoomBehavior, ZoomTransform } from 'd3';

import { NODE_BASE_RADIUS, LINK_SOURCE_PADDING, LINK_TARGET_PADDING, LABEL_OFFSET } from '../constants/graph';
import { getNodeIcon } from '../constants/nodeIcons';
import { accent, edgeBase, textPrimary, textSecondary } from '../constants/theme';
import { makeEdgeKey, resolveAxis, shortenSegment } from '../lib/graph-utils';
import type {
  NetworkLink,
  NetworkNode,
  NodePositionMap,
  SimulationLink,
  SimulationNode,
} from '../types/graph';

type ForceGraphCallbacks = {
  onNodeHover: (nodeId: string | null) => void;
  onNodeClick: (node: SimulationNode) => void;
  onNodeDoubleClick: (node: SimulationNode) => void;
  onEdgeHover: (edgeKey: string | null) => void;
  onCanvasClick: () => void;
  onContextMenuDismiss: () => void;
  onNodeContextMenu: (event: MouseEvent, node: SimulationNode) => void;
};

type UseForceGraphArgs = ForceGraphCallbacks & {
  svgRef: MutableRefObject<SVGSVGElement | null>;
  nodes: NetworkNode[];
  links: NetworkLink[];
  nodePositionsRef: MutableRefObject<NodePositionMap>;
  zoomTransformRef: MutableRefObject<ZoomTransform>;
};

export const useForceGraph = ({
  svgRef,
  nodes,
  links,
  nodePositionsRef,
  zoomTransformRef,
  onNodeHover,
  onNodeClick,
  onNodeDoubleClick,
  onEdgeHover,
  onCanvasClick,
  onContextMenuDismiss,
  onNodeContextMenu,
}: UseForceGraphArgs) => {
  const nodeSelectionRef = useRef<d3.Selection<SVGGElement, SimulationNode, SVGGElement, unknown> | null>(null);
  const linkSelectionRef = useRef<d3.Selection<SVGLineElement, SimulationLink, SVGGElement, unknown> | null>(null);
  const linkLabelSelectionRef = useRef<d3.Selection<SVGTextElement, SimulationLink, SVGGElement, unknown> | null>(
    null
  );
  const zoomBehaviourRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);

  useEffect(() => {
    const svgElement = svgRef.current;
    if (!svgElement) {
      return;
    }

    const svg = d3.select(svgElement);
