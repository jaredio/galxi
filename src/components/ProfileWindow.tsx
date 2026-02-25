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
    </dd>
  </div>
);

const ProfileSectionBlock = ({ id, title, items, editing, onFieldChange }: SectionProps) => (
  <section className="profile-section" aria-labelledby={`profile-section-${id}`}>
    <h3 id={`profile-section-${id}`} className="profile-section-title">
      {title}
    </h3>
    <dl className="profile-kv-grid">
      {items.map((item) => (
        <ProfileFieldRow
          key={item.id}
          {...item}
          editing={editing}
          onFieldChange={onFieldChange}
        />
      ))}
    </dl>
  </section>
);

export const ProfileWindow = ({
  title,
  typeLabel,
  overview,
  sections,
  status,
  iconSrc,
  meta,
  position,
  zIndex,
  onMove,
  onClose,
  onFocus,
  editable = false,
  onFieldChange,
  onOpenEditor,
}: ProfileWindowProps) => {
  const pointerCleanupRef = useRef<(() => void) | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const stopTrackingPointer = useCallback(() => {
    if (pointerCleanupRef.current) {
      pointerCleanupRef.current();
      pointerCleanupRef.current = null;
    }
  }, []);

  useEffect(() => stopTrackingPointer, [stopTrackingPointer]);

  const trackPointer = useCallback(
    (pointerId: number, offsetX: number, offsetY: number) => {
      const handleMove = (event: PointerEvent) => {
        if (event.pointerId !== pointerId) {
          return;
        }
        onMove({
