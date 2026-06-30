"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";

export function NotifyForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email) return;

    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    setLoading(false);
    setSuccess(true);
    setEmail("");

    setTimeout(() => setSuccess(false), 3000);
  }

  return (
    <div className="relative w-full">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row"
      >
        {/* Input */}

        <div className="relative flex-1">
          <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />

          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="h-12 w-full rounded-xl border border-white/10 bg-white/5 pl-11 pr-4 text-sm text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
          />
        </div>

        {/* Button */}

        <button
          type="submit"
          disabled={loading}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 px-7 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-red-500/40 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Sending...
            </>
          ) : (
            <>
              Notify Me
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {success && (
        <p className="mt-3 text-center text-sm text-green-400">
          🎉 Thanks! We'll notify you when we launch.
        </p>
      )}
    </div>
  );
}