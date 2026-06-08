import { beforeEach, describe, expect, it } from 'vitest';

import { clearGraph, hasSavedGraph, loadGraph, saveGraph } from './persistence';

type StoreRecord = Record<string, string>;

class MemoryStorage implements Storage {
  private store: StoreRecord = {};

  get length() {
    return Object.keys(this.store).length;
  }

  clear(): void {
    this.store = {};
  }

  getItem(key: string): string | null {
    return this.store[key] ?? null;
  }

  key(index: number): string | null {
    return Object.keys(this.store)[index] ?? null;
  }

  removeItem(key: string): void {
    delete this.store[key];
  }

  setItem(key: string, value: string): void {
    this.store[key] = value;
  }
}

const STORAGE_KEY = 'galxi-graph-data';

const sampleGraph = () => ({
  nodes: [{ id: 'node-1', label: 'Node 1', type: 'vm', group: '' }],
  links: [{ source: 'node-1', target: 'node-1', relation: 'self' }],
  groups: [
    {
      id: 'group-1',
      type: 'virtualNetwork',
      title: 'Group 1',
