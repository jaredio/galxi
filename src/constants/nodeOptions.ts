import type { NodeType } from '../types/graph';

export type NodeTypeCategory =
  | 'compute'
  | 'network'
  | 'security'
  | 'storage'
  | 'database'
  | 'integration'
  | 'monitoring';

export type NodeTypeOption = {
  value: NodeType;
  label: string;
  description: string;
  category: NodeTypeCategory;
};

export const nodeTypeCategoryOrder: NodeTypeCategory[] = [
  'compute',
  'network',
  'security',
  'storage',
  'database',
  'integration',
  'monitoring',
];

export const nodeTypeCategoryLabels: Record<NodeTypeCategory, string> = {
  compute: 'Compute',
  network: 'Networking',
  security: 'Security',
  storage: 'Storage',
  database: 'Databases',
  integration: 'Integration',
  monitoring: 'Monitoring',
};

export const nodeTypeOptions: NodeTypeOption[] = [
  {
    value: 'vm',
    label: 'Virtual Machine',
    description: 'General purpose compute workloads, Windows/Linux VMs.',
    category: 'compute',
  },
  {
    value: 'vmScaleSet',
    label: 'VM Scale Set',
    description: 'Elastic set of identical VMs with managed scaling.',
    category: 'compute',
  },
  {
    value: 'appService',
    label: 'App Service',
    description: 'Managed web apps and APIs running on App Service Plans.',
    category: 'compute',
  },
  {
    value: 'functionApp',
    label: 'Function App',
    description: 'Serverless runtimes for background jobs and APIs.',
    category: 'compute',
  },
  {
    value: 'containerInstance',
    label: 'Container Instance',
    description: 'Azure Container Instances (ACI) for single-container workloads.',
    category: 'compute',
  },
  {
    value: 'batchAccount',
    label: 'Batch Account',
    value: 'firewall',
    label: 'Firewall',
    description: 'Perimeter security for virtual networks and services.',
    category: 'security',
  },
  {
    value: 'storage',
    label: 'Storage Account',
    description: 'Blob/File/Queue tables for application data.',
    category: 'storage',
  },
  {
    value: 'disk',
    label: 'Managed Disk',
    description: 'Premium/standard disks attached to compute.',
    category: 'storage',
  },
];
