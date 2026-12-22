/** Counts that something happened. Sends no score, answer or identifier, and stores nothing. */
export function track(event: "full-start" | "full-done" | "quick-start" | "quick-done" | "share") {
  fetch(`/t/${event}`, { method: "POST", keepalive: true }).catch(() => {});
}
