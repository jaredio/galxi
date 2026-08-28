import { select, type Selection } from 'd3-selection';

import type { CanvasGroup, GroupLink } from '../../types/graph';
import { getGroupIcon } from '../../constants/groupIcons';

export type GroupResizeHandle =
  | 'top-left'
  | 'top'
  | 'top-right'
  | 'right'
  | 'bottom-right'
  | 'bottom'
  | 'bottom-left'
  | 'left';

export const GROUP_HEADER_HEIGHT = 32;
export const GROUP_CORNER_RADIUS = 14;
export const GROUP_HANDLE_SIZE = 12;
export const GROUP_MIN_WIDTH = 200;
export const GROUP_MIN_HEIGHT = 140;

export const groupHandleDefinitions: Array<{ key: GroupResizeHandle; cursor: string }> = [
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

export const computeGroupResize = (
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
