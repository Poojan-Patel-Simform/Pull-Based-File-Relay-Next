import { z } from 'zod';

import { HTTP_STATUS } from '@/constants/http';
import {
  AppError,
  ExternalServiceError,
  UnauthorizedError,
  ValidationError,
  type FieldErrors,
} from '@/lib/errors';

const fieldErrorsSchema = z.record(z.string(), z.array(z.string()));

/** Shape of every Relay error response. */
const relayErrorBodySchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    requestId: z.string().optional(),
    details: z.unknown().optional(),
  }),
});

function readFieldErrors(details: unknown): FieldErrors {
  const parsed = fieldErrorsSchema.safeParse(details);
  return parsed.success ? parsed.data : {};
}

/**
 * Converts a non-2xx Relay response into a typed `AppError`.
 * Messages come from the Relay's own `message`, never from raw bodies or stack traces.
 */
export async function toApiError(response: Response): Promise<AppError> {
  const json: unknown = await response.json().catch(() => null);
  const body = relayErrorBodySchema.safeParse(json);
  if (!body.success) {
    return new ExternalServiceError('The Relay returned an unexpected error', response.status);
  }
  const { code, message, requestId, details } = body.data.error;
  if (response.status === HTTP_STATUS.UNAUTHORIZED) return new UnauthorizedError(message, code);
  if (response.status === HTTP_STATUS.BAD_REQUEST) {
    return new ValidationError(message, readFieldErrors(details));
  }
  return new AppError({ message, code, status: response.status, requestId });
}
