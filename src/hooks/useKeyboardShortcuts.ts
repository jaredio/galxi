import { useEffect } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import type {
  ConnectionDraft,
  ConnectionEditorSelection,
  ConnectionFormState,
  ContextMenuState,
  NodeFormState,
  PendingDeletion,
} from '../types/appState';

type SetState<T> = Dispatch<SetStateAction<T>>;

type UseKeyboardShortcutsOptions = {
  pendingDeletion: PendingDeletion | null;
  cancelPendingDeletion: () => void;
  confirmPendingDeletion: () => void;
  connectionEditorSelection: ConnectionEditorSelection | null;
  connectionForm: ConnectionFormState | null;
  contextMenu: ContextMenuState | null;
  handleContextMenuDismiss: () => void;
  handleConnectionFormSubmit: () => void;
  nodeForm: NodeFormState | null;
  activeNodeId: string | null;
  selectedGroupId: string | null;
  removeConnectionByKey: (key: string) => void;
  removeGroupConnectionByKey: (key: string) => void;
  requestNodeRemoval: (nodeId: string) => void;
  requestGroupRemoval: (groupId: string) => void;
  setConnectionDraft: SetState<ConnectionDraft | null>;
  setConnectionBuilderMode: SetState<boolean>;
  setConnectionForm: SetState<ConnectionFormState | null>;
  setNodeForm: SetState<NodeFormState | null>;
  setActiveNodeId: SetState<string | null>;
  setHoveredNodeId: SetState<string | null>;
  setHoveredEdgeKey: SetState<string | null>;
  setHoveredGroupLinkKey: SetState<string | null>;
  profileWindowCount: number;
  closeTopProfileWindow: () => void;
  onDuplicateActiveNode: () => void;
};

export const useKeyboardShortcuts = ({
  pendingDeletion,
  cancelPendingDeletion,
  confirmPendingDeletion,
  connectionEditorSelection,
  connectionForm,
  contextMenu,
  handleContextMenuDismiss,
  handleConnectionFormSubmit,
