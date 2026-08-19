import { useMemo } from 'react';
import type { MutableRefObject, MouseEvent as ReactMouseEvent } from 'react';

import type { CanvasViewModel } from '../CanvasView';
import type { ContextMenuItem } from '../../components/ContextMenu';
import type { CanvasGroup, GroupType, NetworkNode } from '../../types/graph';
import type { ContextMenuState } from '../../types/appState';
import type { PanelStateApi } from './usePanelState';
import type { NotificationBannerApi } from './useNotificationBanner';
import type { ProfileWindowsController } from './useProfileWindowsController';

type SidebarModel = {
  onCreateNode: () => void;
  onCreateGroup: (type: GroupType) => void;
  onStartConnection: () => void;
  onOpenTheme: () => void;
  onOpenSettings: () => void;
  onEmptyStateCreate: () => void;
};

type CanvasHandlers = {
  canvasRef: MutableRefObject<SVGSVGElement | null>;
  onCanvasContextMenu: (event: ReactMouseEvent<SVGSVGElement>) => void;
  onCanvasMouseMove: (event: ReactMouseEvent<SVGSVGElement>) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
};

type ContextMenuModel = {
  state: ContextMenuState | null;
  items: ContextMenuItem[];
  onRequestClose: () => void;
};

type UseCanvasViewModelArgs = {
  nodes: NetworkNode[];
  groups: CanvasGroup[];
  welcomeDismissed: boolean;
  sidebar: SidebarModel;
  canvas: CanvasHandlers;
  contextMenu: ContextMenuModel;
  profileWindows: ProfileWindowsController;
  panelState: PanelStateApi;
  notification: NotificationBannerApi;
  requestNodeRemoval: (nodeId: string) => void;
  removeConnectionByKey: (key: string) => void;
  removeGroupConnectionByKey: (key: string) => void;
  handleGroupDelete: () => void;
};

export const useCanvasViewModel = ({
  nodes,
  groups,
  welcomeDismissed,
  sidebar,
  canvas,
  contextMenu,
  profileWindows,
  panelState,
  notification,
  requestNodeRemoval,
  removeConnectionByKey,
