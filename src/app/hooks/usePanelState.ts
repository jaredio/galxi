import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  Dispatch,
  FormEvent,
  MutableRefObject,
  SetStateAction,
} from 'react';

import { usePanelLayout } from '../../hooks/usePanelLayout';
import { makeGroupLinkKey, makeLinkKey } from '../../lib/graph-utils';
import { applyParentAssignments } from '../../lib/groupParenting';
import { sanitizeInput, validateGroupTitle, validateLabel, validateRelation } from '../../lib/validation';
import { sanitizeProfileFieldValue } from '../../lib/profileField';
import {
  createDefaultGroupProfile,
  createDefaultNodeProfile,
  getGroupProfileSchema,
  getNodeProfileSchema,
  mergeProfileWithSchema,
} from '../../schemas/resources';
import type { NodeConnection, NodeFormValues } from '../../components/NodeEditorPanel';
import type {
  CanvasGroup,
  GroupLink,
  GroupPositionMap,
  GroupType,
  NetworkLink,
  NetworkNode,
  NodePositionMap,
  NodeType,
} from '../../types/graph';
import type { ProfileFormSection, ResourceProfileData } from '../../types/profile';
import type {
  ConnectionDraft,
  ConnectionEditorSelection,
  ConnectionFormState,
  ContextMenuState,
  GroupFormState,
  GroupFormValues,
  NodeFormState,
} from '../../types/appState';

type GroupDraftType = GroupType;

const groupDraftPresets: Record<GroupDraftType, { title: string }> = {
  virtualNetwork: { title: 'New Virtual Network' },
  subnet: { title: 'New Subnet' },
  logicalGroup: { title: 'New Logical Group' },
};

type UsePanelStateOptions = {
  nodes: NetworkNode[];
  links: NetworkLink[];
  groups: CanvasGroup[];
  groupLinks: GroupLink[];
  setNodes: Dispatch<SetStateAction<NetworkNode[]>>;
  setLinks: Dispatch<SetStateAction<NetworkLink[]>>;
  setGroups: Dispatch<SetStateAction<CanvasGroup[]>>;
  setGroupLinks: Dispatch<SetStateAction<GroupLink[]>>;
  nodePositionsRef: MutableRefObject<NodePositionMap>;
  groupPositionsRef: MutableRefObject<GroupPositionMap>;
  assignNodeToGroupByPosition: (nodeId: string, position?: { x: number; y: number }) => void;
  setActiveNodeId: Dispatch<SetStateAction<string | null>>;
