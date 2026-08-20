import { useMemo } from 'react';

import { EyeIcon, EditIcon, PlusIcon, SettingsIcon, TrashIcon } from '../../components/icons';
import type { ContextMenuItem } from '../../components/ContextMenu';
import { makeEdgeKey, makeGroupLinkKey } from '../../lib/graph-utils';
import type { ContextMenuState, ConnectionFormState } from '../../types/appState';
import type { GroupLink, NetworkLink } from '../../types/graph';

type UseContextMenuItemsOptions = {
  contextMenu: ContextMenuState | null;
  links: NetworkLink[];
  groupLinks: GroupLink[];
  onAddNodeAtPosition: () => void;
  openProfileWindow: (
    kind: 'node' | 'group',
    resourceId: string,
    options?: { startEditing?: boolean }
  ) => void;
  openConnectionEditorByKey: (linkKey: string, kind: ConnectionFormState['kind']) => void;
  removeConnectionByKey: (linkKey: string) => void;
  removeGroupConnectionByKey: (linkKey: string) => void;
  openGroupEditor: (groupId: string) => void;
  requestGroupRemoval: (groupId: string) => void;
  openNodeEditorById: (nodeId: string) => void;
  requestNodeRemoval: (nodeId: string) => void;
};

export const useContextMenuItems = ({
  contextMenu,
  links,
  groupLinks,
  onAddNodeAtPosition,
  openProfileWindow,
  openConnectionEditorByKey,
  removeConnectionByKey,
  removeGroupConnectionByKey,
  openGroupEditor,
  requestGroupRemoval,
  openNodeEditorById,
  requestNodeRemoval,
}: UseContextMenuItemsOptions): ContextMenuItem[] => {
  const linkByKey = useMemo(() => {
    const map = new Map<string, NetworkLink>();
    links.forEach((link) => map.set(makeEdgeKey(link), link));
    return map;
  }, [links]);

  const groupLinkByKey = useMemo(() => {
    const map = new Map<string, GroupLink>();
    groupLinks.forEach((link) => map.set(makeGroupLinkKey(link), link));
    return map;
  }, [groupLinks]);

  return useMemo(() => {
