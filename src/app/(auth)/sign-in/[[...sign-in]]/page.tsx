"use client";

import { useSignIn } from "@clerk/nextjs";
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
export default function SignInPage() {
  const { signIn, errors, fetchStatus } = useSignIn();
  const navigate = useFinishNavigate();
  const redirectTarget = useRedirectTarget();
  const [email, setEmail] = useState<string | null>(null);
  const [stuck, setStuck] = useState<string | null>(null);
  const pending = fetchStatus === "fetching";

  async function onEmail(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const emailAddress = String(new FormData(e.currentTarget).get("email"));
    const { error } = await signIn.emailCode.sendCode({ emailAddress });
    if (!error) setEmail(emailAddress);
  }

  async function onCode(code: string) {
    const { error } = await signIn.emailCode.verifyCode({ code });
    if (error) return;
    if (signIn.status === "complete") {
      await signIn.finalize({ navigate });
    } else {
      setStuck(`Sign-in couldn't finish (status: ${signIn.status}).`);
    }
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Sign in to Linkify</CardTitle>
        <CardDescription>
          {email ? "Check your email for a code." : "Welcome back."}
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
            onResend={() => signIn.emailCode.sendCode()}
          />
        ) : (
          <>
            <GoogleButton
              disabled={pending}
              onClick={() =>
                signIn.sso({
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
                  <FieldError>{errors.fields.identifier?.message}</FieldError>
                </Field>
                <Button type="submit" disabled={pending}>
                  Continue with email
                </Button>
              </FieldGroup>
            </form>
          </>
        )}
      </CardContent>
      <CardFooter className="text-muted-foreground justify-center text-sm">
        No account?&nbsp;
        <Link href="/sign-up" className="text-foreground underline">
          Sign up
        </Link>
      </CardFooter>
    </Card>
  );
}
