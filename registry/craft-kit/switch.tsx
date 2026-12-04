'use client';
import * as React from 'react';
import { Switch as BaseSwitch } from '@base-ui/react/switch';

export interface SwitchProps extends React.ComponentProps<typeof BaseSwitch.Root> {
  label: string;
}

/** Label and control share one hit target. */
export function Switch({ label, className, ...props }: SwitchProps) {
  return (
    <label className="ck-switch-label">
      <BaseSwitch.Root {...props} className={['ck-switch', className].filter(Boolean).join(' ')}>
        <BaseSwitch.Thumb className="ck-switch-thumb" />
      </BaseSwitch.Root>
      {label}
    </label>
  );
}
