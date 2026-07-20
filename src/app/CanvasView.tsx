import type { FormEvent, MouseEvent as ReactMouseEvent } from 'react';
import type { MutableRefObject } from 'react';

import { GalxiSidebar } from '../components/GalxiSidebar';
import { EmptyState } from '../components/EmptyState';
import { ZoomControls } from '../components/ZoomControls';
import { ContextMenu, type ContextMenuItem } from '../components/ContextMenu';
import { ProfileWindow } from '../components/ProfileWindow';
import { NodeEditorPanel, type NodeConnection, type NodeFormValues } from '../components/NodeEditorPanel';
import { ConnectionEditorPanel } from '../components/ConnectionEditorPanel';
import { GroupEditorPanel } from '../components/GroupEditorPanel';
import { nodeTypeOptions } from '../constants/nodeOptions';
import { buildGroupProfileContent, buildNodeProfileContent } from '../lib/profileData';
import type { ProfileFormSection, ResourceProfileData } from '../types/profile';
import type {
  CanvasGroup,
  GroupLink,
  GroupType,
  NetworkLink,
  NetworkNode,
  NodeType,
} from '../types/graph';
import type {
  ConnectionEditorSelection,
  ConnectionFormState,
  ContextMenuState,
  GroupFormState,
  GroupFormValues,
  NodeFormState,
  PendingDeletion,
  ProfileWindowState,
} from '../types/appState';

type ProfileContext = {
  nodes: NetworkNode[];
  groups: CanvasGroup[];
  links: NetworkLink[];
  groupLinks: GroupLink[];
};

export type CanvasViewModel = {
  sidebar: {
    onCreateNode: () => void;
    onCreateGroup: (type: GroupType) => void;
    onStartConnection: () => void;
    onOpenTheme: () => void;
    onOpenSettings: () => void;
  };
  canvasRef: MutableRefObject<SVGSVGElement | null>;
  onCanvasContextMenu: (event: ReactMouseEvent<SVGSVGElement>) => void;
  onCanvasMouseMove: (event: ReactMouseEvent<SVGSVGElement>) => void;
  emptyState: {
    visible: boolean;
    onCreateNode: () => void;
  };
  zoom: {
    onZoomIn: () => void;
