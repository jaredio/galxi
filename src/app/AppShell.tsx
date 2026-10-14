import { Suspense, lazy, useState } from 'react';

import { CanvasView } from './CanvasView';
import { useAppController } from './hooks/useAppController';
import { Topbar } from '../components/Topbar';
import { ThemePanel } from '../components/ThemePanel';
import { SettingsPanel } from '../components/SettingsPanel';

const DashboardView = lazy(async () => {
  const module = await import('./DashboardView');
  return { default: module.DashboardView };
});

type AppShellProps = {
  workspaceId?: string;
};

export const AppShell = ({ workspaceId }: AppShellProps) => {
  const [themePanelGeometry, setThemePanelGeometry] = useState({
    x: 180,
    y: 120,
    width: 540,
    height: 520,
  });
  const [settingsGeometry, setSettingsGeometry] = useState({
    x: 220,
    y: 160,
    width: 520,
    height: 320,
  });

  const {
    activeTab,
    setActiveTab,
    isCanvasView,
    canvasViewModel,
    dashboardViewModel,
    theme,
    setTheme,
    resetTheme,
    themePanelOpen,
    settingsPanelOpen,
    closeThemePanel,
    closeSettingsPanel,
    exportWorkspace,
    resetWorkspace,

  return (
    <div className="app">
      <Topbar activeTab={activeTab} onSelectTab={setActiveTab} />
      {isCanvasView ? (
        <CanvasView model={canvasViewModel} />
      ) : (
        <Suspense fallback={<div className="view-loading">Loading dashboard…</div>}>
          <DashboardView model={dashboardViewModel} />
        </Suspense>
      )}
    </div>
  );
};

export default AppShell;
