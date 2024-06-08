import { useState, useEffect, RefObject } from "react";

export function useHover<T extends HTMLElement = HTMLElement>(ref: RefObject<T>): boolean {
  const [hovered, setHovered] = useState<boolean>(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onEnter = () => setHovered(true);
    const onLeave = () => setHovered(false);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [ref]);

  return hovered;
}
