import type { MutableRefObject } from 'react';

import { select, type Selection } from 'd3-selection';
import { zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from 'd3-zoom';

import { accent, edgeBase } from '../../constants/theme';

type LayerSelection<T extends Element> = Selection<T, any, any, unknown>;

export type SceneRefs = {
  containerRef: MutableRefObject<LayerSelection<SVGGElement> | null>;
  groupLayerRef: MutableRefObject<LayerSelection<SVGGElement> | null>;
  groupLinkLayerRef: MutableRefObject<LayerSelection<SVGGElement> | null>;
  groupLinkHitLayerRef: MutableRefObject<LayerSelection<SVGGElement> | null>;
  groupLinkLabelLayerRef: MutableRefObject<LayerSelection<SVGGElement> | null>;
  nodeLayerRef: MutableRefObject<LayerSelection<SVGGElement> | null>;
  linkLayerRef: MutableRefObject<LayerSelection<SVGGElement> | null>;
  linkHitLayerRef: MutableRefObject<LayerSelection<SVGGElement> | null>;
  linkLabelLayerRef: MutableRefObject<LayerSelection<SVGGElement> | null>;
  draftLayerRef: MutableRefObject<LayerSelection<SVGGElement> | null>;
  draftLineRef: MutableRefObject<Selection<SVGLineElement, any, any, unknown> | null>;
  svgSelectionRef: MutableRefObject<Selection<SVGSVGElement, unknown, null, undefined> | null>;
  zoomBehaviourRef: MutableRefObject<ZoomBehavior<SVGSVGElement, unknown> | null>;
  viewDimensionsRef: MutableRefObject<{ width: number; height: number }>;
};

type CanvasHandlers = {
  current: {
    onCanvasClick: () => void;
    onContextMenuDismiss: () => void;
  };
};

type SetupSceneArgs = {
  svgRef: MutableRefObject<SVGSVGElement | null>;
  zoomTransformRef: MutableRefObject<ZoomTransform>;
  handlersRef: CanvasHandlers;
  sceneRefs: SceneRefs;
};

export const setupForceGraphScene = ({
  svgRef,
  zoomTransformRef,
  handlersRef,
  sceneRefs,
}: SetupSceneArgs) => {
  const svgElement = svgRef.current;
  if (!svgElement) {
    return undefined;
  }
  const svg = select(svgElement);
  svg.attr('data-theme', 'galxi').style('touch-action', 'none');

  const updateViewBox = () => {
    const width = svgElement.clientWidth || window.innerWidth;
