'use client';

import { Toaster as SonnarToaster } from 'sonner';

export function Toastor() {
  return (
    <SonnerToaster
      position="top-center"
      richColors
      closeButton
      toastOption={{
        duration: 2500,
      }}
      />
  );
}
