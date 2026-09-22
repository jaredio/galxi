
import { describe, expect, it } from 'vitest';

import { buildGroupProfileContent, buildNodeProfileContent } from './profileData';
import type { CanvasGroup, GroupLink, NetworkLink, NetworkNode } from '../types/graph';
import type { ResourceProfileData } from '../types/profile';

const makeNode = (overrides: Partial<NetworkNode>): NetworkNode => ({
  id: 'node-1',
  label: 'App Gateway',
  type: 'applicationGateway',
  group: 'group-2',
  profile: {},
  ...overrides,
});

const makeGroup = (overrides: Partial<CanvasGroup>): CanvasGroup => ({
  id: 'group-1',
  type: 'virtualNetwork',
  title: 'Prod VNet',
  x: 0,
  y: 0,
  width: 400,
  height: 300,
  ...overrides,
});

describe('profileData builders', () => {
  it('buildNodeProfileContent includes placement and connection summaries', () => {
    const subnet = makeGroup({
      id: 'group-2',
      type: 'subnet',
      title: 'App Subnet',
      parentGroupId: 'group-1',
    });
    const nodeProfile: ResourceProfileData = {
      'arm.provisioningState': 'Running',
      'arm.location': 'eastus',
    };
    const targetNode = makeNode({ profile: nodeProfile });
    const peerNode: NetworkNode = {
      id: 'node-2',
      label: 'Backend VM',
      type: 'vm',
      group: 'group-2',
    };
    const links: NetworkLink[] = [
