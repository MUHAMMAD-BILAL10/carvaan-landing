"use client";

import { useActionState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "../animations";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { joinWaitlist, type WaitlistState } from "@/app/actions";

const initialState: WaitlistState | null = null;

export function Waitlist() {
  const [state, formAction, pending] = useActionState(
    joinWaitlist,
    initialState,
  );

  const success = state?.ok === true;

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="relative py-28 md:py-36 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-accent/4 to-accent/8 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-accent/6 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-2xl mx-auto px-6 text-center">
        <FadeIn>
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">
            Early Access
          </span>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2
            id="waitlist-heading"
            className="text-4xl md:text-5xl font-bold tracking-tight mt-4"
          >
            Be the first to{" "}
            <span className="gradient-text">ride with Carvaan</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-muted text-lg mt-5 mb-10">
            Join the waitlist and get early access when we launch. Be part of
            the ride-sharing revolution on your campus.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          {!success ? (
            <form
              action={formAction}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                disabled={pending}
                aria-invalid={state?.ok === false || undefined}
                className="flex-1 px-5 py-3.5 rounded-full bg-white border border-border text-foreground text-sm placeholder:text-muted/60 focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/10 transition-all disabled:opacity-60"
              />
              <motion.button
                type="submit"
                disabled={pending}
                whileHover={!pending ? { scale: 1.02 } : undefined}
                whileTap={!pending ? { scale: 0.98 } : undefined}
                className="px-7 py-3.5 rounded-full bg-accent hover:bg-accent-light text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors duration-200 whitespace-nowrap shadow-md shadow-accent/20 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {pending ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Join Waitlist
                  </>
                )}
              </motion.button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-3 text-teal-600"
            >
              <CheckCircle size={22} />
              <span className="font-medium">{state.message}</span>
            </motion.div>
          )}

          {state?.ok === false && (
            <motion.p
              role="alert"
              aria-live="polite"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex items-center justify-center gap-2 text-sm text-red-600"
            >
              <AlertCircle size={16} />
              {state.message}
            </motion.p>
          )}
        </FadeIn>

        <FadeIn delay={0.4}>
          <p className="text-muted/50 text-xs mt-6">
            No spam, ever. We&apos;ll only email you when we launch.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
