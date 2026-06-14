"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function EmailForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [focused, setFocused] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage("You're on the list. We'll be in touch.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Try again.");
    }
  }

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-md">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.p
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm font-medium py-3"
            style={{ color: "var(--orange)" }}
          >
            {message}
          </motion.p>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-2.5 w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Input */}
            <div className="relative flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="your@company.com"
                required
                disabled={status === "loading"}
                className="w-full px-4 py-3 text-sm rounded-lg border transition-all duration-200 disabled:opacity-50"
                style={{
                  backgroundColor: "var(--input-bg)",
                  borderColor: focused ? "var(--orange)" : "var(--input-border)",
                  color: "var(--fg)",
                  fontFamily: "var(--font-outfit), Outfit, sans-serif",
                  outline: "none",
                  boxShadow: focused ? "0 0 0 3px rgba(255,128,0,0.12)" : "none",
                }}
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={status === "loading" || !email}
              whileHover={!email || status === "loading" ? {} : { scale: 1.02, y: -1 }}
              whileTap={!email || status === "loading" ? {} : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="px-6 py-3 text-sm font-semibold rounded-lg whitespace-nowrap disabled:opacity-40 transition-colors duration-200"
              style={{
                backgroundColor: "var(--btn-bg)",
                color: "var(--btn-fg)",
                fontFamily: "var(--font-outfit), Outfit, sans-serif",
                cursor: !email || status === "loading" ? "not-allowed" : "pointer",
              }}
            >
              {status === "loading" ? (
                <span className="inline-flex items-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    className="inline-block w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full"
                  />
                  Sending
                </span>
              ) : (
                "Get early access →"
              )}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs"
            style={{ color: "#ef4444" }}
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
