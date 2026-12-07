"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { isValidUsername, normalizeUsername } from "@/lib/username";

/**
 * Landing claim field: format check only, then GET /sign-up?username=…
 * Availability is checked in onboarding (F9b), behind sign-in.
 */
export function ClaimField() {
  const [error, setError] = useState(false);

  return (
    <form
      action="/sign-up"
      method="get"
      noValidate
      className="flex max-w-[560px] flex-col gap-2"
      onSubmit={(e) => {
        const input = e.currentTarget.elements.namedItem(
          "username",
        ) as HTMLInputElement;
        if (!isValidUsername(input.value)) {
          e.preventDefault();
          setError(true);
          input.focus();
          return;
        }
        input.value = normalizeUsername(input.value);
      }}
    >
      <div className="border-input bg-background has-[input:focus-visible]:border-primary has-[input:focus-visible]:ring-primary-soft has-aria-invalid:border-destructive! has-aria-invalid:ring-destructive-soft! flex flex-wrap items-center gap-1.5 rounded-[30px] border p-1.5 pl-5 shadow-[0_1px_2px_rgb(20_20_20/.05),0_8px_24px_-12px_rgb(20_20_20/.12)] has-aria-invalid:ring-3 has-[input:focus-visible]:ring-3">
        <label className="flex min-w-0 flex-[1_1_220px] items-center text-[15px]">
          <span className="text-muted-foreground">linkify.co/</span>
          <input
            name="username"
            aria-label="Choose your username"
            aria-invalid={error || undefined}
            aria-describedby={error ? "claim-error" : undefined}
            placeholder="yourname"
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            maxLength={30}
            onChange={() => setError(false)}
            className="text-foreground h-11 min-w-0 flex-1 bg-transparent outline-none"
          />
        </label>
        <Button type="submit" size="lg" className="h-12 max-sm:w-full">
          Claim your link
          <ArrowRight strokeWidth={1.6} />
        </Button>
      </div>
      {error && (
        <p id="claim-error" className="text-destructive-text pl-5 text-xs">
          Use 3–30 lowercase letters, numbers, _ or -.
        </p>
      )}
    </form>
  );
}
