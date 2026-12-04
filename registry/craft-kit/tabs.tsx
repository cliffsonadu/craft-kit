'use client';
import * as React from 'react';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';

export function Tabs({ className, ...props }: React.ComponentProps<typeof BaseTabs.Root>) {
  return <BaseTabs.Root {...props} className={['ck-tabs', className].filter(Boolean).join(' ')} />;
}

export function TabList({ children, ...props }: React.ComponentProps<typeof BaseTabs.List>) {
  return (
    <BaseTabs.List {...props} className="ck-tab-list">
      {children}
      <BaseTabs.Indicator className="ck-tab-indicator" />
    </BaseTabs.List>
  );
}

export function Tab(props: React.ComponentProps<typeof BaseTabs.Tab>) {
  return <BaseTabs.Tab {...props} className="ck-tab" />;
}

export function TabPanel(props: React.ComponentProps<typeof BaseTabs.Panel>) {
  return <BaseTabs.Panel {...props} className="ck-tab-panel" />;
}
