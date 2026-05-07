import { useEffect, useMemo, useRef } from 'react';
import type { ReactNode } from 'react';

type ContextMenuItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  tone?: 'default' | 'danger';
  onSelect: () => void;
};

type ContextMenuProps = {
  x: number;
  y: number;
  items: ContextMenuItem[];
  onRequestClose: () => void;
};

export const ContextMenu = ({ x, y, items, onRequestClose }: ContextMenuProps) => {
  const listRef = useRef<HTMLUListElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusItem = (index: number) => {
    const buttons = buttonRefs.current.filter(Boolean);
    if (buttons.length === 0) {
      return;
    }
    const nextIndex = (index + buttons.length) % buttons.length;
    buttons[nextIndex]?.focus();
  };

  const handlers = useMemo(
    () => ({
      handleKeyDown: (event: KeyboardEvent) => {
        const buttons = buttonRefs.current.filter(Boolean);
        if (buttons.length === 0) {
          return;
        }
        const currentIndex = buttons.findIndex((btn) => btn === document.activeElement);
        switch (event.key) {
          case 'ArrowDown':
            event.preventDefault();
            focusItem((currentIndex + 1) % buttons.length);
            break;
          case 'ArrowUp':
            event.preventDefault();
            focusItem(currentIndex <= 0 ? buttons.length - 1 : currentIndex - 1);
            break;
          case 'Home':
            event.preventDefault();
            focusItem(0);
            break;
          case 'End':
            event.preventDefault();
            focusItem(buttons.length - 1);
            break;
          case 'Escape':
            event.preventDefault();
            onRequestClose();
            break;
          default:
            break;
        }
      },
    }),
    [onRequestClose]
