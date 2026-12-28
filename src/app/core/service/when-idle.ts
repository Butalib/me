const IDLE_TIMEOUT_MILLISECONDS = 1500;

/** Resolves once the browser has finished the work that shows the page. */
export function whenIdle(): Promise<void> {
  return new Promise((resolve) => {
    if ('requestIdleCallback' in globalThis) {
      requestIdleCallback(() => resolve(), { timeout: IDLE_TIMEOUT_MILLISECONDS });
    } else {
      setTimeout(resolve);
    }
  });
}
