import type { NodeType } from '../types/graph';

export type NodeTypeCategory = 'compute' | 'network' | 'security' | 'storage' | 'integration';

export type NodeTypeOption = {
  value: NodeType;
  label: string;
  description: string;
  category: NodeTypeCategory;
};

export const nodeTypeCategoryOrder: NodeTypeCategory[] = ['compute', 'network', 'security', 'storage', 'integration'];

export const nodeTypeCategoryLabels: Record<NodeTypeCategory, string> = {
  compute: 'Compute',
  network: 'Networking',
  security: 'Security',
  storage: 'Storage',
  integration: 'Integration',
};

export const nodeTypeOptions: NodeTypeOption[] = [
  {
    value: 'vm',
    label: 'Virtual Machine',
    description: 'General purpose compute workloads, Windows/Linux VMs.',
    category: 'compute',
  },
  {
    value: 'loadBalancer',
    label: 'Load Balancer',
    description: 'Distribute traffic across services and expose public endpoints.',
    category: 'network',
  },
  {
    value: 'publicIp',
    label: 'Public IP',
    description: 'Static or dynamic public IP addresses for ingress.',
    category: 'network',
  },
  {
    value: 'natGateway',
    label: 'NAT Gateway',
    description: 'Outbound internet access for private resources.',
    category: 'network',
  },
  {
    value: 'networkInterface',
];
