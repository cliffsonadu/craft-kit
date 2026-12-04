import * as React from 'react';

export interface SkeletonProps extends React.HTMLAttributes<HTMLSpanElement> {
  width?: number | string;
  height?: number | string;
}

/** Size it to match the final content exactly so nothing shifts when data arrives. */
export function Skeleton({ width = '100%', height = 16, style, className, ...props }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      {...props}
      className={['ck-skeleton', className].filter(Boolean).join(' ')}
      style={{ width, height, ...style }}
    />
  );
}
