import { HTTP_STATUS } from '@/constants/http';

export type FieldErrors = Record<string, string[]>;

type AppErrorInit = {
  message: string;
  code: string;
  status: number;
  requestId?: string;
  cause?: unknown;
};

/** Base class for every error this app throws on purpose. Carries a machine `code` and HTTP `status`. */
export class AppError extends Error {
  readonly code: string;
  readonly status: number;
  readonly requestId: string | undefined;

  constructor({ message, code, status, requestId, cause }: AppErrorInit) {
    super(message, { cause });
    this.name = new.target.name;
    this.code = code;
    this.status = status;
    this.requestId = requestId;
  }
}

/** A requested resource does not exist. */
export class NotFoundError extends AppError {
  constructor(resource: string) {
    super({ message: `${resource} not found`, code: 'NOT_FOUND', status: HTTP_STATUS.NOT_FOUND });
  }
}

/** The caller has no valid Login. */
export class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required', code = 'UNAUTHORIZED') {
    super({ message, code, status: HTTP_STATUS.UNAUTHORIZED });
  }
}

/** Input failed validation. `fieldErrors` maps field names to messages. */
export class ValidationError extends AppError {
  readonly fieldErrors: FieldErrors;

  constructor(message: string, fieldErrors: FieldErrors = {}) {
    super({ message, code: 'VALIDATION_ERROR', status: HTTP_STATUS.BAD_REQUEST });
    this.fieldErrors = fieldErrors;
  }
}

/** The Relay (or another upstream) failed or answered with something unexpected. */
export class ExternalServiceError extends AppError {
  constructor(message: string, status: number = HTTP_STATUS.BAD_GATEWAY, cause?: unknown) {
    super({ message, code: 'EXTERNAL_SERVICE_ERROR', status, cause });
  }
}

/** The request never reached the Relay (offline, DNS, CORS, aborted). */
export class NetworkError extends AppError {
  constructor(cause?: unknown) {
    super({
      message: 'Could not reach the Relay. Check your connection and try again.',
      code: 'NETWORK_ERROR',
      status: 0,
      cause,
    });
  }
}

/** Narrows `unknown` to `AppError`. */
export function isAppError(error: unknown): error is AppError {
  return error instanceof AppError;
}
