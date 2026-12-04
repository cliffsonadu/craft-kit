'use client';
import * as React from 'react';
import { Menu as BaseMenu } from '@base-ui/react/menu';

export const Menu = BaseMenu.Root;
export const MenuTrigger = BaseMenu.Trigger;

export interface MenuContentProps extends React.ComponentProps<typeof BaseMenu.Popup> {
  sideOffset?: number;
  align?: 'start' | 'center' | 'end';
}

export function MenuContent({ sideOffset = 6, align = 'start', className, ...props }: MenuContentProps) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner sideOffset={sideOffset} align={align}>
        <BaseMenu.Popup {...props} className={['ck-popup ck-menu', className].filter(Boolean).join(' ')} />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export function MenuItem({ className, ...props }: React.ComponentProps<typeof BaseMenu.Item>) {
  return <BaseMenu.Item {...props} className={['ck-menu-item', className].filter(Boolean).join(' ')} />;
}

export function MenuSeparator(props: React.ComponentProps<typeof BaseMenu.Separator>) {
  return <BaseMenu.Separator {...props} className="ck-menu-separator" />;
}
