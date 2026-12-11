'use client';

import { useEffect } from 'react';

import { ErrorView } from '@/components/shared/error-view';

type RootErrorProps = { error: Error & { digest?: string }; reset: () => void };

export default function RootError({ error, reset }: RootErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ErrorView reference={error.digest} onRetry={reset} />;
}
