"use client";

import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const DEFAULT_REDIRECT = "/dashboard";

/** Only same-origin paths are honoured, so `?redirect_url=` can't become an open redirect. */
export function safeRedirect(raw: string | null): string {
  if (!raw) return DEFAULT_REDIRECT;
  try {
    const url = new URL(raw, window.location.origin);
    // Collapse leading slashes: a same-origin URL like "https://us//evil.com" has
    // pathname "//evil.com", which the browser would treat as protocol-relative.
    if (url.origin === window.location.origin)
      return "/" + url.pathname.replace(/^\/+/, "") + url.search;
  } catch {}
  return DEFAULT_REDIRECT;
}

/** Where to go once auth completes: the protected page that sent us here, else /dashboard. */
export function useRedirectTarget() {
  const params = useSearchParams();
  return () => safeRedirect(params.get("redirect_url"));
}

/** `navigate` callback for Clerk's `finalize()`. */
export function useFinishNavigate() {
  const router = useRouter();
  const target = useRedirectTarget();
  return ({ decorateUrl }: { decorateUrl: (url: string) => string }) => {
    const url = decorateUrl(target());
    // decorateUrl may return an absolute URL (Safari ITP cookie refresh) that needs a full navigation.
    if (url.startsWith("http")) window.location.href = url;
    else router.push(url);
  };
}

export function FormError({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <Alert variant="destructive">
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}

export function GoogleButton({
  onClick,
  disabled,
}: {
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      className="w-full"
      onClick={onClick}
      disabled={disabled}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.94l3.66-2.84z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.96 10.96 0 0 0 12 1 11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38z"
        />
      </svg>
      Continue with Google
    </Button>
  );
}

/** 6-digit email code entry; submits automatically once complete. */
export function CodeStep({
  email,
  error,
  pending,
  onSubmit,
  onResend,
}: {
  email: string;
  error?: string | null;
  pending: boolean;
  onSubmit: (code: string) => void;
  onResend: () => void;
}) {
  const [code, setCode] = useState("");
  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(code);
      }}
    >
      <Field>
        <FieldLabel htmlFor="code">
          Enter the 6-digit code sent to {email}
        </FieldLabel>
        <InputOTP
          id="code"
          maxLength={6}
          pattern={REGEXP_ONLY_DIGITS}
          value={code}
          onChange={setCode}
          onComplete={onSubmit}
          autoFocus
          containerClassName="w-full"
        >
          {/* Slots share the card width equally. */}
          <InputOTPGroup className="w-full">
            {Array.from({ length: 6 }, (_, i) => (
              <InputOTPSlot key={i} index={i} className="h-12 flex-1 text-lg" />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <FieldError>{error}</FieldError>
      </Field>
      <Button type="submit" disabled={pending || code.length < 6}>
        Verify
      </Button>
      <Button
        type="button"
        variant="link"
        onClick={onResend}
        disabled={pending}
      >
        Resend code
      </Button>
    </form>
  );
}
