'use client';
import * as React from 'react';
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';

/** Wrap groups so the first tooltip waits and neighbours open instantly. */
export const TooltipProvider = BaseTooltip.Provider;

export interface TooltipProps {
  label: string;
  children: React.ReactElement;
  sideOffset?: number;
}

/** Prefer visible labels and inline help. Tooltips are a last resort. */
export function Tooltip({ label, children, sideOffset = 8 }: TooltipProps) {
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={children} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner sideOffset={sideOffset}>
          <BaseTooltip.Popup className="ck-popup ck-tooltip">{label}</BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
