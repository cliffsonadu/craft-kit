'use client';
import * as React from 'react';
import { Toast } from '@base-ui/react/toast';

export const useToast = Toast.useToastManager;

/** Put once near the root. Prefer inline confirmation where the action happened; toasts are for things that happen elsewhere. */
export function Toaster({ children }: { children?: React.ReactNode }) {
  return (
    <Toast.Provider>
      {children}
      <Toast.Portal>
        <Toast.Viewport className="ck-toast-viewport">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

function ToastList() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast} className="ck-toast">
      <Toast.Content className="ck-toast-content">
        <div className="ck-toast-text">
          <Toast.Title className="ck-title" />
          <Toast.Description className="ck-description" />
        </div>
        <Toast.Close className="ck-button" data-variant="ghost" aria-label="Dismiss">
          ×
        </Toast.Close>
      </Toast.Content>
    </Toast.Root>
  ));
}
