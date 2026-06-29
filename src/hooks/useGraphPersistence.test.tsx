import { act } from 'react-dom/test-utils';
import { createRoot } from 'react-dom/client';
import { StrictMode, useRef } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useGraphPersistence } from './useGraphPersistence';
import type { CanvasGroup, GroupLink, NetworkLink, NetworkNode, NodePositionMap, GroupPositionMap } from '../types/graph';

const saveGraphMock = vi.fn(() => true);
const loadGraphMock = vi.fn(() => null);
const debounceMock = vi.fn(<T extends (...args: any[]) => void>(fn: T) => {
  return (...args: Parameters<T>) => {
    fn(...args);
  };
});

vi.mock('../lib/persistence', () => ({
  saveGraph: saveGraphMock,
  loadGraph: loadGraphMock,
  debounce: debounceMock,
}));

const nodes: NetworkNode[] = [];
const links: NetworkLink[] = [];
const groups: CanvasGroup[] = [];
const groupLinks: GroupLink[] = [];

const TestHarness = ({ layoutVersion }: { layoutVersion: number }) => {
  const nodePositionsRef = useRef<NodePositionMap>({});
  const groupPositionsRef = useRef<GroupPositionMap>({});

  useGraphPersistence({
    nodes,
    links,
    groups,
    groupLinks,
    nodePositionsRef,
    groupPositionsRef,
    replaceGraph: vi.fn(),
    layoutVersion,
