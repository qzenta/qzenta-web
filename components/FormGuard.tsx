"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type TurnstileApi = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/** Cloudflare Turnstile. Shown only when its site key is set. */
function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);

  useEffect(
    () => () => {
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
    },
    []
  );

  return (
    <>
      <div ref={box} />
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => {
          if (!box.current || widget.current || !window.turnstile) return;
          widget.current = window.turnstile.render(box.current, {
            sitekey: SITE_KEY,
            theme: "light",
            callback: onToken,
            "expired-callback": () => onToken(""),
            "error-callback": () => onToken(""),
          });
        }}
      />
    </>
  );
}

/**
 * Guards a form against automated messages.
 * `fields` goes inside the form, `values()` goes into the request, and
 * `restart()` runs after each attempt, because a Turnstile token works once.
 */
export function useFormGuard() {
  const trap = useRef<HTMLInputElement>(null);
  const openedAt = useRef(0);
  const token = useRef("");
  const [round, setRound] = useState(0);

  useEffect(() => {
    openedAt.current = performance.now();
  }, []);

  const onToken = useCallback((value: string) => {
    token.current = value;
  }, []);

  const values = () => ({
    reference: trap.current?.value ?? "",
    elapsed: Math.round(performance.now() - openedAt.current),
    turnstileToken: token.current,
  });

  const restart = () => {
    token.current = "";
    setRound((n) => n + 1);
  };

  const fields = (
    <>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this field empty
          <input ref={trap} type="text" name="reference" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {SITE_KEY && <Turnstile key={round} onToken={onToken} />}
    </>
  );

  return { fields, values, restart };
}
