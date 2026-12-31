"use client";

import { useEffect, useState } from "react";
import {
  Send,
  ChevronDown,
  Bug,
  Star,
  ShieldCheck,
  Clock,
  Megaphone,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NewsletterBar } from "@/components/newsletter-bar";
import { faqs } from "@/lib/data";
import { submitContactMessage } from "@/lib/services/contact";
import { cn } from "@/lib/utils";

const faqIcons = [Bug, Star, ShieldCheck, Clock, Megaphone];

export function ContactClient() {
  const [open, setOpen] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    if (
      new URLSearchParams(window.location.search).get("topic") === "privacy"
    ) {
      setForm((old) => ({
        ...old,
        subject: "Privacy / access or deletion request",
      }));
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await submitContactMessage(form);
    setLoading(false);
    if (result.success) {
      setSubmitted(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } else {
      setError(result.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <>
      {/* HERO */}
      <section className="container-site pt-6">
        <div className="card-surface relative overflow-hidden">
          <div className="relative px-6 py-12 sm:px-10">
            <h1 className="mt-3 max-w-md">Contact Taish Gaming</h1>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Found a mistake, own a picture we use, or have an idea for the site? Write to us here.
            </p>
          </div>
        </div>
      </section>

      {/* CARDS + FORM */}
      <section className="container-site grid gap-6 py-7 lg:grid-cols-[320px_1fr]">
        <div className="space-y-4">
          <div className="card-surface space-y-2 p-4">
            <h2>What to write about</h2>
            <ul className="space-y-1.5 text-[13px] text-muted-foreground">
              <li>A correction: something on a page is wrong or out of date.</li>
              <li>A picture you own and want removed. We handle these first.</li>
              <li>A page, tool or part of the map that does not work.</li>
              <li>A news tip or an idea for a guide.</li>
            </ul>
          </div>
        </div>

        {submitted ? (
          <div className="card-surface p-8 flex flex-col items-center justify-center text-center space-y-3">
            <CheckCircle className="w-12 h-12 text-emerald-500" />
            <h2>
              Message sent
            </h2>
            <p className="text-sm text-muted-foreground max-w-sm">
              Thank you for contacting the Taish Gaming team. We will read it and reply by email if it needs an answer.
            </p>
            <Button
              onClick={() => setSubmitted(false)}
              variant="outline"
              className="mt-4"
            >
              Send another message
            </Button>
          </div>
        ) : (
          <form className="card-surface p-6" onSubmit={handleSubmit}>
            <h2>Your message</h2>

            {error && (
              <p className="mt-3 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm font-semibold text-rose-400">
                {error}
              </p>
            )}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-foreground"
                >
                  Your name
                </label>
                <Input
                  id="contact-name"
                  placeholder="Your name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-foreground"
                >
                  Your email
                </label>
                <Input
                  id="contact-email"
                  placeholder="Your email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>
            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold text-foreground"
              >
                Subject
              </label>
              <Input
                id="contact-subject"
                placeholder="Subject"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
            </div>
            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-foreground"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                placeholder="Message"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="min-h-[140px] w-full rounded-lg border border-input bg-card px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <Button type="submit" className="mt-5 w-full" disabled={loading}>
              {loading ? "Transmitting..." : "Send Message"}{" "}
              <Send className="h-4 w-4 ml-1.5" />
            </Button>
          </form>
        )}
      </section>

      {/* FAQ */}
      <section className="container-site pb-8">
        <h2 className="mb-6">
          Common questions
        </h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="card-surface overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                className="flex w-full items-center gap-4 px-5 py-4 text-left"
              >
                <span className="icon-tile h-9 w-9 border border-primary/40 bg-primary/10 text-primary">
                  {(() => {
                    const Icon = faqIcons[i];
                    return <Icon className="h-4 w-4" />;
                  })()}
                </span>
                <span className="flex-1 text-sm font-semibold">{f.q}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-muted-foreground transition-transform",
                    open === i && "rotate-180",
                  )}
                />
              </button>
              {open === i && (
                <p className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="container-site pb-10">
        <NewsletterBar />
      </section>
    </>
  );
}
