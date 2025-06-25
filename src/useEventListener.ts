import { useEffect, useRef, RefObject } from "react";

export function useEventListener<K extends keyof WindowEventMap>(
  eventName: K,
  handler: (e: WindowEventMap[K]) => void,
  element?: RefObject<HTMLElement>
): void {
  const saved = useRef(handler);
  useEffect(() => { saved.current = handler; }, [handler]);
  useEffect(() => {
    const target: Window | HTMLElement | null = element?.current ?? window;
    if (!target?.addEventListener) return;
    const listener = (e: Event) => saved.current(e as WindowEventMap[K]);
    target.addEventListener(eventName, listener);
    return () => target.removeEventListener(eventName, listener);
  }, [eventName, element]);
}
