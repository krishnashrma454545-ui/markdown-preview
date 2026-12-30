'use client';

import { Toaster as SonnerToaster } from 'sonner';

export function Toastor() {
  return (
    <SonnerToaster
      position="top-center"
      richColors
      closeButton
      toastOptions={{
        duration: 2500,
      }}
      />
  );
}
