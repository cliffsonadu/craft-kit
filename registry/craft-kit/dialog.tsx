'use client';
import * as React from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';

export const Dialog = BaseDialog.Root;
export const DialogTrigger = BaseDialog.Trigger;
export const DialogClose = BaseDialog.Close;

export interface DialogContentProps extends Omit<React.ComponentProps<typeof BaseDialog.Popup>, 'title'> {
  title: React.ReactNode;
  description?: React.ReactNode;
}

/** Centred dialog. Prefer inline UI or a popover when the task is small. */
export function DialogContent({ title, description, className, children, ...props }: DialogContentProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="ck-backdrop" />
      <BaseDialog.Popup {...props} className={['ck-dialog', className].filter(Boolean).join(' ')}>
        <BaseDialog.Title className="ck-title">{title}</BaseDialog.Title>
        {description ? <BaseDialog.Description className="ck-description">{description}</BaseDialog.Description> : null}
        {children}
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}
