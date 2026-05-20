import type { Dispatch, SetStateAction } from 'react';
import type { GroupType, NodeType } from './graph';

export type CanvasContextMenuState = {
  kind: 'canvas';
  screenX: number;
  screenY: number;
  graphX: number;
  graphY: number;
};

export type NodeContextMenuState = {
  kind: 'node';
  screenX: number;
  screenY: number;
  nodeId: string;
};

export type ConnectionContextMenuState = {
  kind: 'connection';
  screenX: number;
  screenY: number;
  edgeKey: string;
};

export type GroupConnectionContextMenuState = {
  kind: 'group-connection';
  screenX: number;
  screenY: number;
  linkKey: string;
};

export type GroupContextMenuState = {
  kind: 'group';
  screenX: number;
  screenY: number;
  groupId: string;
};

export type ContextMenuState =
  | CanvasContextMenuState
  | NodeContextMenuState
  | ConnectionContextMenuState
  | GroupConnectionContextMenuState
  | GroupContextMenuState;

export type NodeFormState =
