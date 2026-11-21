import { useEffect, useMemo, useRef, useState } from 'react';
import type { MutableRefObject } from 'react';
import { Circle, Group, Layer, Line, Rect, Stage, Text as KonvaText } from 'react-konva';
import type Konva from 'konva';
import getStroke from 'perfect-freehand';
import type { KonvaEventObject } from 'konva/lib/Node';

import type { CanvasDrawing, DrawingTool } from '../types/graph';

type DrawingLayerProps = {
  tool: DrawingTool | null;
  drawings: CanvasDrawing[];
  onChange: (next: CanvasDrawing[]) => void;
  penSize: number;
  penColor: string;
  eraserSize: number;
  size: { width: number; height: number };
  canvasRef: MutableRefObject<SVGSVGElement | null>;
  zoomTransformRef: MutableRefObject<{ x: number; y: number; k: number }>;
};

type Point = { x: number; y: number };

const createId = () =>
  typeof globalThis.crypto?.randomUUID === 'function'
    ? globalThis.crypto.randomUUID()
    : `drawing-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const DEFAULT_PEN_SIZE = 6;
const DEFAULT_ERASER_SIZE = 18;
const DEFAULT_PEN_COLOR = '#6b7280';
const ACCENT = '#2b2f36';
const ACCENT_RGB = '43, 47, 54';
const ACCENT_SOFT = `rgba(${ACCENT_RGB}, 0.8)`;
const ACCENT_FILL = `rgba(${ACCENT_RGB}, 0.12)`;
const ACCENT_FILL_ACTIVE = `rgba(${ACCENT_RGB}, 0.16)`;

const penPointsToPath = (points: Point[], size: number) => {
  const stroke = getStroke(points, { size, thinning: 0.4, smoothing: 0.6 });
  if (!stroke.length) return '';
  const d = stroke
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`)
    .join(' ');
  return `${d} Z`;
};

const hitTest = (drawing: CanvasDrawing, point: Point, tolerance = 8) => {
  if (drawing.type === 'eraser') {
    return false;
  }
  if (drawing.type === 'rect') {
    const x1 = drawing.x ?? 0;
    const y1 = drawing.y ?? 0;
    const x2 = x1 + (drawing.width ?? 0);
    const y2 = y1 + (drawing.height ?? 0);
    return point.x >= x1 && point.x <= x2 && point.y >= y1 && point.y <= y2;
  }
  if (drawing.type === 'circle') {
    const dx = point.x - (drawing.x ?? 0);
    const dy = point.y - (drawing.y ?? 0);
