"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import { subscribeNewsletter } from "@/lib/services/newsletter";

interface NewsletterBarProps {
  title?: string;
  text?: string;
  className?: string;
}

export function NewsletterBar({
  title = "Get new guides by email",
  text = "We write when there is something new to read.",
  className,
}: NewsletterBarProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    const res = await subscribeNewsletter(email);
    setLoading(false);
    if (res.success) {
      setSuccessMessage(res.message || "Check your email to confirm your subscription.");
      setStatus("success");
      setEmail("");
    } else {
      setStatus("error");
    }
  }

  return (
    <div className={cn("card-surface relative overflow-hidden", className)}>
      <div className="relative flex flex-col gap-5 px-6 py-6 md:flex-row md:items-center">
        <div className="flex-1">
          <h3>{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{text}</p>
        </div>
        {status === "success" ? (
          <div className="flex items-center gap-2 rounded-xl border border-neon-green/40 bg-neon-green/10 px-4 py-3">
            <CheckCircle className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">{successMessage}</p>
          </div>
        ) : (
          <form className="w-full max-w-md" onSubmit={handleSubmit} aria-label="Newsletter sign-up">
            <label htmlFor="newsletter-bar-email" className="mb-1.5 block text-xs font-semibold text-foreground">Email address</label>
            <div className="flex gap-2">
              <div className="flex-1">
                <Input
                  id="newsletter-bar-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  disabled={loading}
                />
              </div>
              <Button type="submit" className="shrink-0 min-h-[44px]" disabled={loading}>
                {loading ? "..." : "Subscribe"}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
