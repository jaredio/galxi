import { getGroupIcon } from '../constants/groupIcons';
import { getNodeIcon } from '../constants/nodeIcons';
import { nodeTypeLabelMap } from '../constants/nodeTypeLabels';
import { groupTypeLabelMap } from '../constants/groupLabels';
import {
  createDefaultGroupProfile,
  createDefaultNodeProfile,
  getGroupProfileSchema,
  getMetaFromProfile,
  getNodeProfileSchema,
  getStatusFromProfile,
  mergeProfileWithSchema,
} from '../schemas/resources';
import type { CanvasGroup, NetworkLink, NetworkNode } from '../types/graph';
import type { ProfileField, ProfileSection, ProfileWindowContent, ResourceProfileData } from '../types/profile';

type ProfileBuildContext = {
  nodes: NetworkNode[];
  groups: CanvasGroup[];
  links: NetworkLink[];
};

const statusTone = (status: string): 'success' | 'warning' | 'danger' | 'info' | 'neutral' => {
  const normalized = status.toLowerCase();
  if (['running', 'active', 'healthy', 'operational'].some((key) => normalized.includes(key))) {
    return 'success';
  }
  if (['stopped', 'disabled', 'warning', 'degraded'].some((key) => normalized.includes(key))) {
    return 'warning';
  }
  if (['error', 'failed', 'blocked'].some((key) => normalized.includes(key))) {
    return 'danger';
  }
  return 'neutral';
};

const buildSections = (
  schemaSections: Array<{
    id: string;
    title: string;
    fields: Array<{ id: string; label: string; editable?: boolean }>;
  }>,
  profile: ResourceProfileData
): {
  overview: ProfileField[];
  sections: ProfileSection[];
} => {
  const sections = schemaSections.map<ProfileSection>((section) => ({
    id: section.id,
    title: section.title,
    items: section.fields.map((field) => ({
      id: `${section.id}.${field.id}`,
      label: field.label,
      value: profile[`${section.id}.${field.id}`] ?? '',
      editable: field.editable !== false,
    })),
  }));

  const [overviewSection, ...rest] = sections;
  return {
