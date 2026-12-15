import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(update: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => matchMedia(query).matches,
    () => false,
  );
}

// Only probe when a 3D section approaches the viewport.
let available: boolean | undefined;

export function supportsWebGL() {
  if (available !== undefined) return available;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    available = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    available = false;
  }
  return available;
}
