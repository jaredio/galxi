import { useEffect, useRef, useState } from 'react';

import {
  CircleIcon,
  EraserIcon,
  HandIcon,
  LinkIcon,
  NetworkIcon,
  PaletteIcon,
  PenIcon,
  PlusCircleIcon,
  RectangleIcon,
  SettingsIcon,
  TextIcon,
} from './icons';
import styles from './GalxiSidebar.module.css';

type GroupType = 'virtualNetwork' | 'subnet' | 'logicalGroup';
type DrawingTool = 'rect' | 'circle' | 'pen' | 'text' | 'eraser' | 'hand';

type GalxiSidebarProps = {
  onCreateNode: () => void;
  onCreateGroup: (type: GroupType) => void;
  onStartConnection: () => void;
  onOpenTheme: () => void;
  onOpenSettings: () => void;
  onSelectDrawingTool: (tool: DrawingTool) => void;
  activeDrawingTool: DrawingTool | null;
  penSize: number;
  penColor: string;
  eraserSize: number;
  onPenSizeChange: (value: number) => void;
  onPenColorChange: (value: string) => void;
  onEraserSizeChange: (value: number) => void;
};

export const GalxiSidebar = ({
  onCreateNode,
  onCreateGroup,
  onStartConnection,
  onOpenTheme,
  onOpenSettings,
  onSelectDrawingTool,
  activeDrawingTool,
  penSize,
  penColor,
  eraserSize,
  onPenSizeChange,
  onPenColorChange,
  onEraserSizeChange,
}: GalxiSidebarProps) => {
  const [openConfig, setOpenConfig] = useState<'pen' | 'eraser' | null>(null);
  const sidebarRef = useRef<HTMLDivElement | null>(null);
  const closeConfig = () => setOpenConfig(null);

  useEffect(() => {
    if (!openConfig) return;
    const handleGlobal = (event: MouseEvent | PointerEvent) => {
      const target = event.target as Node | null;
      if (sidebarRef.current && target && sidebarRef.current.contains(target)) {
        return;
      }
      closeConfig();
    };
    document.addEventListener('pointerdown', handleGlobal, true);
    document.addEventListener('click', handleGlobal, true);
    return () => {
      document.removeEventListener('pointerdown', handleGlobal, true);
      document.removeEventListener('click', handleGlobal, true);
    };
  }, [openConfig]);

  const renderBrushPopover = (kind: 'pen' | 'eraser') => {
  return (
    <aside className={styles.sidebar} aria-label="Canvas create and utility controls">
      <div className={styles.section}>
        <div className={`${styles.sectionHeading} ${styles.sectionHeadingLogo}`}>
          <img
            src={brandLogo}
            alt=""
            aria-hidden="true"
            className={styles.sectionLogo}
          />
          <p className={styles.sectionTitle}>Create</p>
        </div>

        <button type="button" className={styles.command} onClick={onCreateNode}>
          <PlusCircleIcon className={styles.icon} />
          <span className={styles.label}>Node</span>
        </button>

        <button type="button" className={styles.command} onClick={onStartConnection}>
          <LinkIcon className={styles.icon} />
          <span className={styles.label}>Connection</span>
        </button>

        <button
          type="button"
          className={styles.command}
          onClick={() => onCreateGroup('logicalGroup')}
        >
          <NetworkIcon className={styles.icon} />
          <span className={styles.label}>Group</span>
        </button>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeading}>
          <p className={styles.sectionTitle}>Utilities</p>
        </div>

        <button type="button" className={styles.command} onClick={onOpenTheme}>
          <PaletteIcon className={styles.icon} />
          <span className={styles.label}>Theme</span>
        </button>

        <button type="button" className={styles.command} onClick={onOpenSettings}>
          <SettingsIcon className={styles.icon} />
          <span className={styles.label}>Settings</span>
        </button>
      </div>
    </aside>
  );
};
