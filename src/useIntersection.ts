import { useEffect, useState, RefObject } from "react";

export function useIntersection<T extends HTMLElement = HTMLElement>(
  ref: RefObject<T>,
  options: IntersectionObserverInit = { threshold: 0.1 }
): IntersectionObserverEntry | null {
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([e]) => setEntry(e), options);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, options]);

  return entry;
}
