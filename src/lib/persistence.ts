/**
 * Data persistence utilities using localStorage
 * Provides save/load functionality for graph data
 */

import type { CanvasGroup, GroupLink, NetworkLink, NetworkNode } from '../types/graph';
import { logger } from './logger';

const STORAGE_KEY = 'galxi-graph-data';
const STORAGE_VERSION = 1;

export type GraphData = {
  version: number;
  timestamp: string;
  nodes: NetworkNode[];
  links: NetworkLink[];
  groups: CanvasGroup[];
  groupLinks: GroupLink[];
};

/**
 * Saves graph data to localStorage
 */
export const saveGraph = (data: {
  nodes: NetworkNode[];
  links: NetworkLink[];
  groups: CanvasGroup[];
  groupLinks: GroupLink[];
}): boolean => {
  try {
    const graphData: GraphData = {
      version: STORAGE_VERSION,
      timestamp: new Date().toISOString(),
      ...data,
    };

    const serialized = JSON.stringify(graphData);
    localStorage.setItem(STORAGE_KEY, serialized);

    logger.debug('Graph data saved to localStorage', {
      nodeCount: data.nodes.length,
      linkCount: data.links.length,
      groupCount: data.groups.length,
    });

