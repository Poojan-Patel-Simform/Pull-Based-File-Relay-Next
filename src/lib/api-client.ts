import type { z } from 'zod';

import { HTTP_METHOD, HTTP_STATUS, type HttpMethod } from '@/constants/http';
import { toApiError } from '@/lib/api-error';
import { env } from '@/lib/env';
import { ExternalServiceError, NetworkError } from '@/lib/errors';

const REQUEST_TIMEOUT_MS = 10_000;

type RequestOptions<T> = {
  schema: z.ZodType<T>;
  body?: unknown;
  signal?: AbortSignal;
};

function buildSignal(signal: AbortSignal | undefined): AbortSignal {
  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  return signal ? AbortSignal.any([signal, timeout]) : timeout;
}

function buildInit(method: HttpMethod, { body, signal }: Omit<RequestOptions<unknown>, 'schema'>) {
  const hasBody = body !== undefined;
  const init: RequestInit = {
    method,
    signal: buildSignal(signal),
    // The Relay owns the Login cookie; the browser sends it, we never read it (ADR 0002).
    credentials: 'include',
    headers: hasBody ? { 'Content-Type': 'application/json' } : undefined,
    body: hasBody ? JSON.stringify(body) : undefined,
  };
  return init;
}

async function send(path: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(new URL(path, env.NEXT_PUBLIC_RELAY_URL), init);
  } catch (error) {
    throw new NetworkError(error);
  }
}

async function readBody(response: Response): Promise<unknown> {
  if (response.status === HTTP_STATUS.NO_CONTENT) return undefined;
  return response.json().catch(() => undefined);
}

async function request<T>(
  method: HttpMethod,
  path: string,
  options: RequestOptions<T>,
): Promise<T> {
  const response = await send(path, buildInit(method, options));
  if (!response.ok) throw await toApiError(response);
  const parsed = options.schema.safeParse(await readBody(response));
  if (!parsed.success) {
    throw new ExternalServiceError(
      'The Relay sent an unexpected response',
      undefined,
      parsed.error,
    );
  }
  return parsed.data;
}

/**
 * Typed client for the Relay JSON API. Every response is parsed with `options.schema`,
 * failures are thrown as `AppError` subclasses, and each request times out after 10 seconds.
 * Pass `z.void()` as the schema for 204 responses.
 */
export const apiClient = {
  get: <T>(path: string, options: RequestOptions<T>): Promise<T> =>
    request(HTTP_METHOD.GET, path, options),
  post: <T>(path: string, options: RequestOptions<T>): Promise<T> =>
    request(HTTP_METHOD.POST, path, options),
  put: <T>(path: string, options: RequestOptions<T>): Promise<T> =>
    request(HTTP_METHOD.PUT, path, options),
  patch: <T>(path: string, options: RequestOptions<T>): Promise<T> =>
    request(HTTP_METHOD.PATCH, path, options),
  delete: <T>(path: string, options: RequestOptions<T>): Promise<T> =>
    request(HTTP_METHOD.DELETE, path, options),
};
