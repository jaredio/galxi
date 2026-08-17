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
}: UseCanvasHighlighterArgs) => {
  const previousHighlightRef = useRef<{
    activeNodeId: string | null;
    hoveredNodeId: string | null;
    hoveredEdgeKey: string | null;
  }>({ activeNodeId: null, hoveredNodeId: null, hoveredEdgeKey: null });

  useEffect(() => {
    const nodeSelection = nodeSelectionRef.current;
    const linkSelection = linkSelectionRef.current;
    const linkLabelSelection = linkLabelSelectionRef.current;

    if (!nodeSelection || !linkSelection || !linkLabelSelection) {
      previousHighlightRef.current = { activeNodeId, hoveredNodeId, hoveredEdgeKey };
      return;
    }

    const previous = previousHighlightRef.current;
    const nodesToUpdate = new Set<string>();
    if (previous.activeNodeId) nodesToUpdate.add(previous.activeNodeId);
    if (previous.hoveredNodeId) nodesToUpdate.add(previous.hoveredNodeId);
    if (activeNodeId) nodesToUpdate.add(activeNodeId);
    if (hoveredNodeId) nodesToUpdate.add(hoveredNodeId);

    const nodeRadiusFor = (nodeId: string) => {
      if (nodeId === activeNodeId) {
        return NODE_ACTIVE_RADIUS;
      }
      if (nodeId === hoveredNodeId) {
        return NODE_HOVER_RADIUS;
      }
      return NODE_BASE_RADIUS;
    };

    if (nodesToUpdate.size > 0) {
      const subset = nodeSelection.filter((datum: SimulationNode) => nodesToUpdate.has(datum.id));
      subset
        .classed('node--active', (datum: SimulationNode) => datum.id === activeNodeId)
        .classed('node--hovered', (datum: SimulationNode) => datum.id === hoveredNodeId);

      subset
        .select<SVGCircleElement>('circle.node-hit-area')
        .attr('r', (datum: SimulationNode) => nodeRadiusFor(datum.id) + 12);

      subset
        .select<SVGImageElement>('image.node-icon')
        .attr('x', (datum: SimulationNode) => -nodeRadiusFor(datum.id))
        .attr('y', (datum: SimulationNode) => -nodeRadiusFor(datum.id))
        .attr('width', (datum: SimulationNode) => nodeRadiusFor(datum.id) * 2)
        .attr('height', (datum: SimulationNode) => nodeRadiusFor(datum.id) * 2)
