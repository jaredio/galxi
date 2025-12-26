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
    svg.selectAll('*').remove();
    svg.attr('data-theme', 'galxi').style('touch-action', 'none');

    const width = svgElement.clientWidth || window.innerWidth;
    const height = svgElement.clientHeight || window.innerHeight;

    svg.attr('viewBox', `${-width / 2} ${-height / 2} ${width} ${height}`);

    const container = svg.append('g').attr('class', 'graph-root');
    const linkLayer = container.append('g').attr('class', 'link-layer');
    const linkLabelLayer = container.append('g').attr('class', 'link-label-layer');
    const nodeLayer = container.append('g').attr('class', 'node-layer');

    const simNodes: SimulationNode[] = nodes.map((node) => {
      if (!nodePositionsRef.current[node.id]) {
        nodePositionsRef.current[node.id] = {
          x: (Math.random() - 0.5) * width * 0.6,
          y: (Math.random() - 0.5) * height * 0.6,
        };
      }
      const { x, y } = nodePositionsRef.current[node.id];
      return {
        ...node,
        x,
        y,
        fx: x,
        fy: y,
      };
    });

    const simLinks: SimulationLink[] = links.map((link) => ({ ...link }));

    const linkSelection = linkLayer
      .selectAll<SVGLineElement, SimulationLink>('line')
      .data(simLinks)
      .join('line')
      .attr('class', 'link-line')
      .attr('stroke', edgeBase)
      .attr('stroke-width', 1.6)
      .attr('stroke-linecap', 'round')
      .attr('stroke-opacity', 0.45)
      .style('cursor', 'pointer')
      .attr('marker-end', 'url(#arrowhead-base)');

    const linkLabelSelection = linkLabelLayer
      .selectAll<SVGTextElement, SimulationLink>('text')
      .data(simLinks)
      .join('text')
      .attr('class', 'link-label')
      .attr('fill', textSecondary)
      .attr('font-size', 11)
      .attr('opacity', 0.35)
      .text((datum) => datum.relation);

    const nodeSelection = nodeLayer
      .selectAll<SVGGElement, SimulationNode>('g')
      .data(simNodes)
      .join('g')
      .attr('class', 'node')
      .style('cursor', 'pointer');

    nodeSelection
      .append('image')
      .attr('class', 'node-icon')
