import type { CanvasGroup, GroupType } from '../types/graph';

const GROUP_PARENT_RULES: Record<GroupType, GroupType[]> = {
  virtualNetwork: ['logicalGroup'],
  subnet: ['virtualNetwork', 'logicalGroup'],
  logicalGroup: ['logicalGroup'],
};

const GROUP_PARENT_PRIORITY: Record<GroupType, number> = {
  logicalGroup: 1,
  virtualNetwork: 2,
  subnet: 3,
};

const SPATIAL_CELL_SIZE = 320;

export const groupArea = (group: CanvasGroup) => group.width * group.height;

export const pointWithinGroup = (point: { x: number; y: number }, group: CanvasGroup) =>
  point.x >= group.x &&
  point.x <= group.x + group.width &&
  point.y >= group.y &&
  point.y <= group.y + group.height;

const groupContainsGroup = (child: CanvasGroup, parent: CanvasGroup) =>
  child.x >= parent.x &&
  child.y >= parent.y &&
  child.x + child.width <= parent.x + parent.width &&
  child.y + child.height <= parent.y + parent.height;

const cachedGroupArea = (group: CanvasGroup, cache: Map<string, number>) => {
  if (!cache.has(group.id)) {
    cache.set(group.id, groupArea(group));
  }
  return cache.get(group.id)!;
};

const sortParentTypesByPriority = (types: GroupType[]) =>
  [...types].sort((a, b) => (GROUP_PARENT_PRIORITY[b] ?? 0) - (GROUP_PARENT_PRIORITY[a] ?? 0));

const buildCandidateMapByType = (
  groups: CanvasGroup[],
  areaCache: Map<string, number>
): Map<GroupType, CanvasGroup[]> => {
  const map = new Map<GroupType, CanvasGroup[]>();
  groups.forEach((group) => {
    cachedGroupArea(group, areaCache);
    const list = map.get(group.type);
    if (list) {
      list.push(group);
    } else {
      map.set(group.type, [group]);
    }
  });
  map.forEach((list) => {
    list.sort((a, b) => cachedGroupArea(a, areaCache) - cachedGroupArea(b, areaCache));
  });
  return map;
