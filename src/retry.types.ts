export type RetryOptions = {
  retries: number;
  baseDelay: number;
  shouldRetry?: (error: unknown) => boolean;
  jitter?: boolean;
};