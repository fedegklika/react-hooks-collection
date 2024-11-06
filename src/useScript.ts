import { useState, useEffect } from "react";

type ScriptStatus = "idle" | "loading" | "ready" | "error";

export function useScript(src: string): ScriptStatus {
  const [status, setStatus] = useState<ScriptStatus>(src ? "loading" : "idle");

  useEffect(() => {
    if (!src) { setStatus("idle"); return; }

    let script = document.querySelector<HTMLScriptElement>(\`script[src="\${src}"]\`);

    if (!script) {
      script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.setAttribute("data-status", "loading");
      document.body.appendChild(script);

      const handleLoad = () => { script?.setAttribute("data-status", "ready"); };
      const handleError = () => { script?.setAttribute("data-status", "error"); };
      script.addEventListener("load", handleLoad);
      script.addEventListener("error", handleError);
    }

    const setFromAttribute = (e: Event) => {
      setStatus((e.type === "load" ? "ready" : "error") as ScriptStatus);
    };
    script.addEventListener("load", setFromAttribute);
    script.addEventListener("error", setFromAttribute);

    return () => {
      script?.removeEventListener("load", setFromAttribute);
      script?.removeEventListener("error", setFromAttribute);
    };
  }, [src]);

  return status;
}
