import { FloatingPanel } from './FloatingPanel';
import { PaletteIcon } from './icons';
import type { Theme } from '../constants/theme';

type ThemeField = {
  key: keyof Theme;
  label: string;
};

const fields: ThemeField[] = [
  { key: 'accent', label: 'Accent' },
  { key: 'accentHover', label: 'Accent Hover' },
  { key: 'background', label: 'Background' },
  { key: 'surface', label: 'Surface' },
  { key: 'hover', label: 'Hover' },
  { key: 'edge', label: 'Borders' },
  { key: 'textPrimary', label: 'Text Primary' },
  { key: 'textSecondary', label: 'Text Secondary' },
  { key: 'nodeFill', label: 'Node Fill' },
  { key: 'nodeBorder', label: 'Node Border' },
  { key: 'nodeGlow', label: 'Node Glow' },
  { key: 'iconAccent', label: 'Icon Accent' },
];

type ThemePanelProps = {
  theme: Theme;
  onChangeTheme: (next: Theme) => void;
  onClose: () => void;
  onReset: () => void;
  position: { x: number; y: number };
  size: { width: number; height: number };
  onMove: (next: { x: number; y: number }) => void;
  onResize: (next: { x: number; y: number; width: number; height: number }) => void;
};

export const ThemePanel = ({
  theme,
  onChangeTheme,
  onClose,
  onReset,
  position,
  size,
  onMove,
  onResize,
}: ThemePanelProps) => {
  const handleInput = (key: keyof Theme, value: string) => {
    onChangeTheme({
      ...theme,
      [key]: value,
    });
  };

  const headerContent = (
    <div className="node-editor-title">
      <div className="node-editor-icon node-editor-icon--pill">
        <PaletteIcon />
      </div>
