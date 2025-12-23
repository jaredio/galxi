import type { FormEvent } from 'react';

import { CloseIcon, EditIcon, TrashIcon } from './icons';
import type { NodeType } from '../types/graph';

export type NodeFormMode = 'create' | 'edit';

export type NodeFormValues = {
  label: string;
  type: NodeType;
  group: string;
};

export type NodeConnection = {
  key: string;
  direction: 'incoming' | 'outgoing';
  peerLabel: string;
  relation: string;
};

type NodeEditorPanelProps = {
  mode: NodeFormMode;
  values: NodeFormValues;
  onLabelChange: (value: string) => void;
  onTypeChange: (value: NodeType) => void;
  onGroupChange: (value: string) => void;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onDeleteNode: () => void;
  nodeTypeOptions: Array<{ value: NodeType; label: string }>;
  connections: NodeConnection[];
  onConnectionRelationChange: (key: string, relation: string) => void;
  onConnectionRemove: (key: string) => void;
};

export const NodeEditorPanel = ({
  mode,
  values,
  onLabelChange,
  onTypeChange,
  onGroupChange,
  onClose,
  onSubmit,
  onDeleteNode,
  nodeTypeOptions,
  connections,
  onConnectionRelationChange,
  onConnectionRemove,
}: NodeEditorPanelProps) => (
