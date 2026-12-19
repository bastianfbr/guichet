/** Says why nothing shows. Silent in production builds. */
export function debug(...details: unknown[]): void {
  if (import.meta.env.DEV) console.debug('[guichet]', ...details)
}
