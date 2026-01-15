import type { FC } from 'react';

import { NetworkIcon, PaletteIcon, PlusCircleIcon, SettingsIcon } from './icons';

type GroupType = 'virtualNetwork' | 'subnet' | 'logicalGroup';

type GalxiSidebarProps = {
  onCreateNode: () => void;
  onCreateGroup: (type: GroupType) => void;
  onOpenTheme: () => void;
  onOpenSettings: () => void;
};

const groupOptions: Array<{ id: GroupType; label: string }> = [
  { id: 'virtualNetwork', label: 'Virtual Network' },
  { id: 'subnet', label: 'Subnet' },
  { id: 'logicalGroup', label: 'Logical Grouping' },
];

export const GalxiSidebar: FC<GalxiSidebarProps> = ({
  onCreateNode,
  onCreateGroup,
  onOpenTheme,
  onOpenSettings,
}) => (
  <aside className="galxi-sidebar" aria-label="Canvas create and utility controls">
    <div className="galxi-sidebar__section">
      <p className="galxi-sidebar__section-title">Create</p>

      <button type="button" className="galxi-sidebar__command" onClick={onCreateNode}>
        <PlusCircleIcon className="galxi-sidebar__icon" />
        <span className="galxi-sidebar__label">New Node</span>
      </button>

      <div className="galxi-sidebar__group">
        <button
          type="button"
