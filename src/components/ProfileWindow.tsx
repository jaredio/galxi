import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

import type { ProfileField, ProfileSection, ProfileWindowContent } from '../types/profile';
import { CloseIcon, EditIcon } from './icons';

type ProfileWindowProps = ProfileWindowContent & {
  position: { x: number; y: number };
  zIndex: number;
  onMove: (position: { x: number; y: number }) => void;
  onClose: () => void;
  onFocus: () => void;
  editable?: boolean;
  onFieldChange?: (fieldId: string, value: string) => void;
  onOpenEditor?: () => void;
};

type SectionProps = ProfileSection & {
  editing: boolean;
  onFieldChange?: (fieldId: string, value: string) => void;
};

type FieldProps = ProfileField & {
  editing: boolean;
  onFieldChange?: (fieldId: string, value: string) => void;
};

const STATUS_OPTIONS = ['Unknown', 'Running', 'Stopped', 'Degraded', 'Error', 'Healthy', 'Active', 'Disabled'];

const isStatusField = (fieldId: string) => fieldId.endsWith('.status');

const ProfileFieldRow = ({ id, label, value, editable = true, editing, onFieldChange }: FieldProps) => (
  <div className="profile-kv">
    <dt>{label}</dt>
    <dd>
      {editing && editable && onFieldChange ? (
        isStatusField(id) ? (
          <select
            className="profile-select"
            value={value}
            onChange={(event) => onFieldChange(id, event.target.value)}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : (
          <input
            className="profile-input"
            value={value}
            onChange={(event) => onFieldChange(id, event.target.value)}
          />
        )
      ) : (
        <span>{value}</span>
      )}
