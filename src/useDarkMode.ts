import { useEffect, useState } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { useMediaQuery } from "./useMediaQuery";

export function useDarkMode(): [boolean, (v: boolean) => void] {
  const systemPrefersDark = useMediaQuery("(prefers-color-scheme: dark)");
  const [stored, setStored] = useLocalStorage<boolean | null>("dark-mode", null);
  const enabled = stored === null ? systemPrefersDark : stored;

  useEffect(() => {
    const root = document.documentElement;
    if (enabled) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [enabled]);

  return [enabled, setStored];
}
