'use client';
import * as React from 'react';
import { Drawer as BaseDrawer } from '@base-ui/react/drawer';

type Side = 'right' | 'bottom';

export interface DrawerProps extends Omit<React.ComponentProps<typeof BaseDrawer.Root>, 'swipeDirection'> {
  side?: Side;
}

const SideContext = React.createContext<Side>('right');

/** Swipe to dismiss drawer. Bottom sheets on mobile, side panels on desktop. */
export function Drawer({ side = 'right', ...props }: DrawerProps) {
  return (
    <SideContext.Provider value={side}>
      <BaseDrawer.Root swipeDirection={side === 'right' ? 'right' : 'down'} {...props} />
    </SideContext.Provider>
  );
}

export const DrawerTrigger = BaseDrawer.Trigger;
export const DrawerClose = BaseDrawer.Close;

export interface DrawerContentProps extends Omit<React.ComponentProps<typeof BaseDrawer.Popup>, 'title'> {
  title: React.ReactNode;
  description?: React.ReactNode;
}

export function DrawerContent({ title, description, className, children, ...props }: DrawerContentProps) {
  const side = React.useContext(SideContext);
  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop className="ck-backdrop" />
      <BaseDrawer.Viewport className="ck-drawer-viewport" data-side={side}>
        <BaseDrawer.Popup {...props} data-side={side} className={['ck-drawer', className].filter(Boolean).join(' ')}>
          {side === 'bottom' ? <div className="ck-drawer-handle" aria-hidden="true" /> : null}
          <BaseDrawer.Content>
            <BaseDrawer.Title className="ck-title">{title}</BaseDrawer.Title>
            {description ? <BaseDrawer.Description className="ck-description">{description}</BaseDrawer.Description> : null}
            {children}
          </BaseDrawer.Content>
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}
