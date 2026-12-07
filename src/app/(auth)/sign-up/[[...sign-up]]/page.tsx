"use client";

import { useSignUp } from "@clerk/nextjs";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import {
  CodeStep,
  FormError,
  GoogleButton,
  useFinishNavigate,
  useRedirectTarget,
} from "@/components/auth/auth-shared";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// Passwordless: email -> 6-digit code, or Google.
export default function SignUpPage() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const navigate = useFinishNavigate();
  const redirectTarget = useRedirectTarget();
  const [email, setEmail] = useState<string | null>(null);
  const [stuck, setStuck] = useState<string | null>(null);
  const pending = fetchStatus === "fetching";

  async function onEmail(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const emailAddress = String(new FormData(e.currentTarget).get("email"));
    const { error } = await signUp.create({ emailAddress });
    if (error) return;
    const sent = await signUp.verifications.sendEmailCode();
    if (!sent.error) setEmail(emailAddress);
  }

  async function onCode(code: string) {
    const { error } = await signUp.verifications.verifyEmailCode({ code });
    if (error) return;
    if (signUp.status === "complete") {
      await signUp.finalize({ navigate });
    } else {
      // e.g. the Clerk instance still requires a password this form doesn't collect.
      setStuck(
        `Sign-up couldn't finish: Clerk still requires ${signUp.missingFields.join(", ") || "more information"}.`,
      );
    }
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Create your Linkify</CardTitle>
        <CardDescription>
          {email
            ? "Verify your email to finish."
            : "One link for everything you share."}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <FormError message={errors.global?.[0]?.message ?? stuck} />
        {email ? (
          <CodeStep
            email={email}
            error={errors.fields.code?.message}
            pending={pending}
            onSubmit={onCode}
            onResend={() => signUp.verifications.sendEmailCode()}
          />
        ) : (
          <>
            <GoogleButton
              disabled={pending}
              onClick={() =>
                signUp.sso({
                  strategy: "oauth_google",
                  redirectUrl: redirectTarget(),
                  redirectCallbackUrl: "/sso-callback",
                })
              }
            />
            <FieldSeparator>or</FieldSeparator>
            <form onSubmit={onEmail}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                  <FieldError>{errors.fields.emailAddress?.message}</FieldError>
                </Field>
                {/* Clerk bot protection renders its CAPTCHA here when needed. */}
                <div id="clerk-captcha" />
                <Button type="submit" disabled={pending}>
                  Continue with email
                </Button>
              </FieldGroup>
            </form>
          </>
        )}
      </CardContent>
      <CardFooter className="text-muted-foreground justify-center text-sm">
        Already have an account?&nbsp;
        <Link href="/sign-in" className="text-foreground underline">
          Sign in
        </Link>
      </CardFooter>
    </Card>
  );
}
