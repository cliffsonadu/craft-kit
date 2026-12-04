'use client';
import * as React from 'react';
import { Popover as BasePopover } from '@base-ui/react/popover';

export const Popover = BasePopover.Root;
export const PopoverTrigger = BasePopover.Trigger;
export const PopoverClose = BasePopover.Close;

export interface PopoverContentProps extends Omit<React.ComponentProps<typeof BasePopover.Popup>, 'title'> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  sideOffset?: number;
}

/** Lighter than a dialog: use for small edits and details next to their trigger. */
export function PopoverContent({ title, description, sideOffset = 8, className, children, ...props }: PopoverContentProps) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner sideOffset={sideOffset}>
        <BasePopover.Popup {...props} className={['ck-popup ck-popover', className].filter(Boolean).join(' ')}>
          {title ? <BasePopover.Title className="ck-title">{title}</BasePopover.Title> : null}
          {description ? <BasePopover.Description className="ck-description">{description}</BasePopover.Description> : null}
          {children}
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}
