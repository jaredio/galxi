import { useCallback, useRef, useState } from 'react';

import type { ProfileWindowState } from '../types/appState';

type OpenOptions = {
  startEditing?: boolean;
};

export const useProfileWindows = () => {
  const [profileWindows, setProfileWindows] = useState<ProfileWindowState[]>([]);
  const profileSpawnIndexRef = useRef(0);
  const profileZIndexRef = useRef(60);
  const profileEditNonceRef = useRef(0);

  const clampProfilePosition = useCallback((position: { x: number; y: number }) => {
    const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 900;
    const width = 420;
    const paddingX = 24;
    const paddingY = 80;
    const maxX = Math.max(paddingX, viewportWidth - width - paddingX);
    const maxY = Math.max(paddingY, viewportHeight - 200);
    return {
      x: Math.min(Math.max(paddingX, position.x), maxX),
      y: Math.min(Math.max(paddingY, position.y), maxY),
    };
  }, []);

  const getProfileSpawnPosition = useCallback(() => {
    const offset = profileSpawnIndexRef.current++;
    const column = offset % 3;
    const row = Math.floor(offset / 3);
    return clampProfilePosition({
      x: 320 + column * 40,
      y: 110 + row * 32,
    });
  }, [clampProfilePosition]);

  const getNextProfileZIndex = useCallback(() => {
    profileZIndexRef.current += 1;
    return profileZIndexRef.current;
  }, []);

  const openProfileWindow = useCallback(
