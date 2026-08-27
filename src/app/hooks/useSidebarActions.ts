import { useCallback } from 'react';
import type { Dispatch, SetStateAction } from 'react';

import type { ContextMenuState } from '../../types/appState';
import type { GroupType } from '../../types/graph';
import type { NodeFormValues } from '../../components/NodeEditorPanel';

type UseSidebarActionsArgs = {
  contextMenu: ContextMenuState | null;
  getGraphCenterPosition: () => { x: number; y: number };
  openCreateNodeForm: (position: { x: number; y: number }, overrides?: Partial<NodeFormValues>) => void;
  openGroupDraft: (groupType: GroupType, position: { x: number; y: number }) => void;
  showUtilityToast: (message: string) => void;
  setWelcomeDismissed: Dispatch<SetStateAction<boolean>>;
};

export const useSidebarActions = ({
  contextMenu,
  getGraphCenterPosition,
  openCreateNodeForm,
  openGroupDraft,
  showUtilityToast,
  setWelcomeDismissed,
}: UseSidebarActionsArgs) => {
  const handleSidebarCreateNode = useCallback(() => {
    const position = getGraphCenterPosition();
    openCreateNodeForm(position);
  }, [getGraphCenterPosition, openCreateNodeForm]);

  const handleSidebarCreateGroup = useCallback(
    (groupType: GroupType) => {
      const center = getGraphCenterPosition();
      openGroupDraft(groupType, center);
    },
