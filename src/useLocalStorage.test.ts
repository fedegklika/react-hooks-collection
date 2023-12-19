import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { useLocalStorage } from "./useLocalStorage";

describe("useLocalStorage", () => {
  beforeEach(() => { localStorage.clear(); });

  it("returns initial value when key is absent", () => {
    const { result } = renderHook(() => useLocalStorage("k", "default"));
    expect(result.current[0]).toBe("default");
  });

  it("persists and retrieves value", () => {
    const { result } = renderHook(() => useLocalStorage("k", "a"));
    act(() => { result.current[1]("b"); });
    expect(result.current[0]).toBe("b");
    expect(JSON.parse(localStorage.getItem("k")!)).toBe("b");
  });
});
