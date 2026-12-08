export function trackEvent(name: string, props?: Record<string, unknown>) {
  // Analytics hook: disabled by default. Configure provider via env in future phase.
  if (import.meta.env.DEV) {
    console.debug('[analytics]', name, props ?? {});
  }
}
