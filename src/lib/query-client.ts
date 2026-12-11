import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';

import {
  DEFAULT_STALE_TIME_MS,
  MAX_QUERY_RETRIES,
  REDIRECT_PARAM,
  SIGN_IN_PATH,
} from '@/constants/query';
import { HTTP_STATUS } from '@/constants/http';
import { isAppError, UnauthorizedError } from '@/lib/errors';

declare module '@tanstack/react-query' {
  interface Register {
    mutationMeta: { skipUnauthorizedRedirect?: boolean };
  }
}

function isClientError(error: unknown): boolean {
  return (
    isAppError(error) &&
    error.status >= HTTP_STATUS.BAD_REQUEST &&
    error.status < HTTP_STATUS.INTERNAL_SERVER_ERROR
  );
}

function shouldRetry(failureCount: number, error: unknown): boolean {
  return !isClientError(error) && failureCount < MAX_QUERY_RETRIES;
}

/** The single place a 401 from the Relay is handled: a full reload to sign-in drops all cached data. */
function redirectToSignIn(): void {
  if (window.location.pathname === SIGN_IN_PATH) return;
  const next = encodeURIComponent(window.location.pathname + window.location.search);
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a hard navigation is intended: it drops all cached data
  window.location.href = `${SIGN_IN_PATH}?${REDIRECT_PARAM}=${next}`;
}

function handleUnauthorized(error: unknown): void {
  if (error instanceof UnauthorizedError) redirectToSignIn();
}

/** Creates the app's QueryClient with central 401 handling and 4xx-aware retries. */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    queryCache: new QueryCache({ onError: handleUnauthorized }),
    mutationCache: new MutationCache({
      onError: (...[error, , , mutation]) => {
        if (!mutation.meta?.skipUnauthorizedRedirect) handleUnauthorized(error);
      },
    }),
    defaultOptions: {
      queries: { staleTime: DEFAULT_STALE_TIME_MS, retry: shouldRetry },
      mutations: { retry: false },
    },
  });
}
