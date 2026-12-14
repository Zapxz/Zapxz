"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authFormSchema } from "@/lib/validations/job";
import { useDemo } from "@/lib/mock/demo-store";
import { DemoBadge } from "@/components/shared/demo-badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardFooter } from "@/components/ui/card";
import { FieldError, Input, Label } from "@/components/ui/input";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const { pushToast } = useDemo();
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const raw = {
      name: mode === "signup" ? String(form.get("name") ?? "") : undefined,
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
    };
    const parsed = authFormSchema.safeParse(raw);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      pushToast("Fix the form fields to continue.", "error");
      return;
    }
    setErrors({});
    pushToast(
      mode === "login"
        ? "Demo login accepted — no real session yet."
        : "Demo signup accepted — Supabase auth comes next.",
      "success",
    );
    router.push("/");
  }

  return (
    <Card className="w-full max-w-md">
      <form onSubmit={onSubmit} noValidate>
        <CardBody className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="font-display text-3xl text-foreground">
                {mode === "login" ? "Welcome back" : "Join Neighborly"}
              </h1>
              <p className="mt-1 text-sm text-muted">
                {mode === "login"
                  ? "Sign in to post jobs, apply, and message neighbors."
                  : "Create an account to help — or get help — nearby."}
              </p>
            </div>
            <DemoBadge label="Mock auth" />
          </div>

          {mode === "signup" ? (
            <div>
              <Label htmlFor="name">Display name</Label>
              <Input id="name" name="name" autoComplete="name" />
              <FieldError>{errors.name}</FieldError>
            </div>
          ) : null}

          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
            />
            <FieldError>{errors.email}</FieldError>
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
            />
            <FieldError>{errors.password}</FieldError>
          </div>
        </CardBody>
        <CardFooter className="flex flex-col items-stretch gap-3">
          <Button type="submit" size="lg">
            {mode === "login" ? "Log in" : "Create account"}
          </Button>
          <p className="text-center text-sm text-muted">
            {mode === "login" ? (
              <>
                New here?{" "}
                <Link href="/signup" className="font-semibold text-accent">
                  Sign up
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-accent">
                  Log in
                </Link>
              </>
            )}
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
