'use client';
import * as React from 'react';
import { Button as BaseButton } from '@base-ui/react/button';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface ButtonProps extends React.ComponentProps<typeof BaseButton> {
  variant?: Variant;
  /** Shows progress but keeps the label, per interface guidelines. */
  loading?: boolean;
}

export function Button({ variant = 'primary', loading = false, className, children, disabled, ...props }: ButtonProps) {
  return (
    <BaseButton
      {...props}
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
      aria-busy={loading || undefined}
      data-variant={variant}
      className={['ck-button', className].filter(Boolean).join(' ')}
    >
      {children}
      {loading ? <span aria-hidden="true">…</span> : null}
    </BaseButton>
  );
}
