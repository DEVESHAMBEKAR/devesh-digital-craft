import type { MouseEvent } from "react";

/**
 * Updates CSS `--mouse-x` and `--mouse-y` custom properties on a `.glass-card`
 * element so its radial spotlight border tracks the cursor smoothly.
 */
export function handleCardSpotlight(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  event.currentTarget.style.setProperty("--mouse-x", `${x}px`);
  event.currentTarget.style.setProperty("--mouse-y", `${y}px`);
}
