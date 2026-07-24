import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent, MouseEvent as ReactMouseEvent } from 'react';
import type { ZoomTransform } from 'd3';
import * as d3 from 'd3';

import type { NodeConnection, NodeFormValues } from '../../components/NodeEditorPanel';
import type { DashboardEntity } from '../../components/DashboardPage';
import type { CanvasViewModel } from '../CanvasView';
import type { DashboardViewModel } from '../DashboardView';
import {
  NODE_ACTIVE_RADIUS,
  NODE_BASE_RADIUS,
  NODE_HOVER_RADIUS,
  LABEL_OFFSET,
  LINK_SOURCE_PADDING,
  LINK_TARGET_PADDING,
  LINK_BASE_WIDTH,
} from '../../constants/graph';
import type { TabId } from '../../constants/tabs';
import { accent, applyTheme, baseTheme, edgeBase, textPrimary, textSecondary } from '../../constants/theme';
import { useForceGraph } from '../../hooks/useForceGraph';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import { useGraphPersistence } from '../../hooks/useGraphPersistence';
import { usePanelLayout } from '../../hooks/usePanelLayout';
import { useContextMenuItems } from '../../hooks/useContextMenuItems';
import { useProfileWindows } from '../../hooks/useProfileWindows';
import { useDeletionBanner } from '../../hooks/useDeletionBanner';
import { useGraphOrchestration } from '../../hooks/useGraphOrchestration';
import { useLayoutVersion } from '../../hooks/useLayoutVersion';
import {
  linkTouchesNode,
  makeEdgeKey,
  makeGroupLinkKey,
  makeLinkKey,
  resolveAxis,
  resolveId,
  shortenSegment,
} from '../../lib/graph-utils';
import { generateDashboardSummary } from '../../lib/dashboardData';
import {
  createDefaultGroupProfile,
  createDefaultNodeProfile,
  getGroupProfileSchema,
  getNodeProfileSchema,
  mergeProfileWithSchema,
} from '../../schemas/resources';
import { applyParentAssignments, groupArea, pointWithinGroup } from '../../lib/groupParenting';
import { sanitizeInput, validateGroupTitle, validateLabel, validateRelation } from '../../lib/validation';
import { sanitizeProfileFieldValue } from '../../lib/profileField';
import type {
  CanvasGroup,
  GroupPositionMap,
  GroupType,
  NodePositionMap,
  NodeType,
  SimulationLink,
  SimulationNode,
} from '../../types/graph';
import type { ProfileFormSection, ResourceProfileData } from '../../types/profile';
import { useGraphStore } from '../../state/graphStore';
import type {
  ConnectionEditorSelection,
  ConnectionFormState,
  GroupFormState,
