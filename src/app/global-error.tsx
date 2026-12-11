'use client';

import { useEffect } from 'react';

import { ErrorView } from '@/components/shared/error-view';

type GlobalErrorProps = { error: Error & { digest?: string }; reset: () => void };

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <ErrorView reference={error.digest} onRetry={reset} />
      </body>
    </html>
  );
}
