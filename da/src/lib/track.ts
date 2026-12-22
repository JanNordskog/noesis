/** Counts that something happened. Sends no answers or identifier, and stores nothing. */
export function track(event: "full-start" | "full-done" | "quick-start" | "quick-done" | `quick-score/${number}` | "share") {
  fetch(`/t/da-${event}`, { method: "POST", keepalive: true }).catch(() => {});
}
