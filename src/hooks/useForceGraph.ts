import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import * as d3 from 'd3';
import type { D3DragEvent, ZoomBehavior, ZoomTransform } from 'd3';
import {
  NODE_BASE_RADIUS,
  LINK_SOURCE_PADDING,
  LINK_TARGET_PADDING,
  LABEL_OFFSET,
  LINK_BASE_WIDTH,
} from '../constants/graph';
import { getGroupIcon } from '../constants/groupIcons';
import { getNodeIcon } from '../constants/nodeIcons';
import { accent, edgeBase, textSecondary } from '../constants/theme';
import { makeEdgeKey, makeGroupLinkKey, resolveAxis, shortenSegment } from '../lib/graph-utils';
import type { ConnectionDraft } from '../types/appState';
import type {
  CanvasGroup,
  GroupLink,
  GroupPositionMap,
  NetworkLink,
  NetworkNode,
  NodePositionMap,
  SimulationLink,
  SimulationNode,
} from '../types/graph';
type ConnectionDraftState = ConnectionDraft | null;
type GroupResizeHandle =
  | 'top-left'
  | 'top'
  | 'top-right'
  | 'right'
  | 'bottom-right'
  | 'bottom'
  | 'bottom-left'
  | 'left';
const GROUP_HEADER_HEIGHT = 32;
const GROUP_CORNER_RADIUS = 14;
const GROUP_HANDLE_SIZE = 12;
const GROUP_MIN_WIDTH = 200;
const GROUP_MIN_HEIGHT = 140;
const groupHandleDefinitions: Array<{ key: GroupResizeHandle; cursor: string }> = [
  { key: 'top-left', cursor: 'nwse-resize' },
  { key: 'top', cursor: 'ns-resize' },
  { key: 'top-right', cursor: 'nesw-resize' },
  { key: 'right', cursor: 'ew-resize' },
  { key: 'bottom-right', cursor: 'nwse-resize' },
  { key: 'bottom', cursor: 'ns-resize' },
  { key: 'bottom-left', cursor: 'nesw-resize' },
  { key: 'left', cursor: 'ew-resize' },
];
const clampDimension = (value: number, min: number) => Math.max(min, value);
const computeGroupResize = (
  handle: GroupResizeHandle,
  origin: { x: number; y: number; width: number; height: number },
  dx: number,
  dy: number
) => {
  let { x, y, width, height } = origin;
  const adjustWidth = (delta: number, anchor: 'left' | 'right') => {
    if (anchor === 'right') {
      width = clampDimension(origin.width + delta, GROUP_MIN_WIDTH);
    } else {
      const nextWidth = clampDimension(origin.width - delta, GROUP_MIN_WIDTH);
      x = origin.x + (origin.width - nextWidth);
      width = nextWidth;
    }
  };
  const adjustHeight = (delta: number, anchor: 'top' | 'bottom') => {
    if (anchor === 'bottom') {
      height = clampDimension(origin.height + delta, GROUP_MIN_HEIGHT);
    } else {
      const nextHeight = clampDimension(origin.height - delta, GROUP_MIN_HEIGHT);
      y = origin.y + (origin.height - nextHeight);
      height = nextHeight;
    }
  };
  switch (handle) {
    case 'top-left':
      adjustWidth(dx, 'left');
      adjustHeight(dy, 'top');
      break;
    case 'top':
      adjustHeight(dy, 'top');
      break;
    case 'top-right':
      adjustWidth(dx, 'right');
      adjustHeight(dy, 'top');
      break;
    case 'right':
      adjustWidth(dx, 'right');
      break;
    case 'bottom-right':
      adjustWidth(dx, 'right');
      adjustHeight(dy, 'bottom');
      break;
    case 'bottom':
      adjustHeight(dy, 'bottom');
      break;
    case 'bottom-left':
      adjustWidth(dx, 'left');
      adjustHeight(dy, 'bottom');
      break;
    case 'left':
      adjustWidth(dx, 'left');
      break;
    default:
      break;
  }
  return { x, y, width, height };
};
const computeHandlePosition = (handle: GroupResizeHandle, width: number, height: number) => {
  const half = GROUP_HANDLE_SIZE / 2;
  switch (handle) {
    case 'top-left':
      return { x: -half, y: -half };
    case 'top':
      return { x: width / 2 - half, y: -half };
    case 'top-right':
      return { x: width - half, y: -half };
    case 'right':
      return { x: width - half, y: height / 2 - half };
    case 'bottom-right':
      return { x: width - half, y: height - half };
    case 'bottom':
      return { x: width / 2 - half, y: height - half };
    case 'bottom-left':
      return { x: -half, y: height - half };
    case 'left':
      return { x: -half, y: height / 2 - half };
