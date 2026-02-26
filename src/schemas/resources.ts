import type { GroupType, NodeType } from '../types/graph';
import type { ResourceProfileData } from '../types/profile';

type ResourceFieldSchema = {
  id: string;
  label: string;
  defaultValue: string;
  editable?: boolean;
};

type ResourceSectionSchema = {
  id: string;
  title: string;
  fields: ResourceFieldSchema[];
};

type ResourceSchema = {
  sections: ResourceSectionSchema[];
  statusField?: string;
  metaFields?: Array<{ id: string; label: string }>;
};

const makeSections = (sections: ResourceSectionSchema[]): ResourceSectionSchema[] =>
  sections.map((section) => ({
    ...section,
    fields: section.fields.map((field) => ({ editable: true, ...field })),
  }));

const vmSchema: ResourceSchema = {
  statusField: 'overview.status',
  metaFields: [{ id: 'overview.location', label: 'Region' }],
  sections: makeSections([
    {
      id: 'overview',
      title: 'Overview',
      fields: [
        { id: 'status', label: 'Status', defaultValue: 'Unknown' },
        { id: 'size', label: 'Size', defaultValue: '' },
        { id: 'os', label: 'Operating System', defaultValue: '' },
        { id: 'location', label: 'Location', defaultValue: '' },
      ],
    },
    {
      id: 'network',
      title: 'Network',
      fields: [
        { id: 'subnet', label: 'Subnet', defaultValue: '' },
        { id: 'virtualNetwork', label: 'Virtual Network', defaultValue: '' },
        { id: 'privateIp', label: 'Private IP', defaultValue: '' },
        { id: 'publicIp', label: 'Public IP', defaultValue: '' },
      ],
    },
    {
      id: 'storage',
      title: 'Storage',
      fields: [
        { id: 'osDisk', label: 'OS Disk', defaultValue: '' },
        { id: 'dataDisks', label: 'Data Disks', defaultValue: '' },
        { id: 'storageType', label: 'Storage Type', defaultValue: '' },
      ],
