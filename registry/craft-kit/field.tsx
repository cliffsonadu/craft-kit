'use client';
import * as React from 'react';
import { Field as BaseField } from '@base-ui/react/field';

export interface FieldProps extends React.ComponentProps<typeof BaseField.Control> {
  label: string;
  description?: React.ReactNode;
  /** Message shown when the browser reports the value as missing. */
  requiredMessage?: string;
}

/** Label, control, description and error wired together. Errors sit next to the field. */
export function Field({ label, description, requiredMessage, className, ...props }: FieldProps) {
  return (
    <BaseField.Root className="ck-field">
      <BaseField.Label className="ck-label">{label}</BaseField.Label>
      <BaseField.Control {...props} className={['ck-input', className].filter(Boolean).join(' ')} />
      {description ? <BaseField.Description className="ck-field-description">{description}</BaseField.Description> : null}
      {requiredMessage ? (
        <BaseField.Error className="ck-field-error" match="valueMissing">
          {requiredMessage}
        </BaseField.Error>
      ) : null}
      <BaseField.Error className="ck-field-error" match="typeMismatch" />
    </BaseField.Root>
  );
}
