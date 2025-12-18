import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent, MouseEvent as ReactMouseEvent } from 'react';
import type { ZoomTransform } from 'd3';
import * as d3 from 'd3';

import './App.css';

import { ContextMenu } from './components/ContextMenu';
import { EmptyState } from './components/EmptyState';
import { NodeEditorPanel, type NodeConnection, type NodeFormValues } from './components/NodeEditorPanel';
import { EditIcon, PlusIcon, TrashIcon } from './components/icons';
import { Topbar } from './components/Topbar';
import { ZoomControls } from './components/ZoomControls';
import {
  NODE_ACTIVE_RADIUS,
  NODE_BASE_RADIUS,
  NODE_HOVER_RADIUS,
  LABEL_OFFSET,
  LINK_SOURCE_PADDING,
  LINK_TARGET_PADDING,
} from './constants/graph';
import { nodeTypeOptions } from './constants/nodeOptions';
import type { TabId } from './constants/tabs';
import { accent, applyTheme, baseTheme, edgeBase, textPrimary, textSecondary } from './constants/theme';
import { networkData } from './data/network';
import { useForceGraph } from './hooks/useForceGraph';
import { linkTouchesNode, makeEdgeKey, makeLinkKey, resolveAxis, resolveId, shortenSegment } from './lib/graph-utils';
import type {
  NetworkLink,
  NetworkNode,
  NodePositionMap,
  SimulationLink,
  SimulationNode,
} from './types/graph';

type CanvasContextMenuState = {
  kind: 'canvas';
  screenX: number;
  screenY: number;
  graphX: number;
  graphY: number;
};

type NodeContextMenuState = {
  kind: 'node';
  screenX: number;
  screenY: number;
  nodeId: string;
};

type ContextMenuState = CanvasContextMenuState | NodeContextMenuState;

type NodeFormState =
  | {
      mode: 'create';
      position: { x: number; y: number };
    }
  | {
      mode: 'edit';
