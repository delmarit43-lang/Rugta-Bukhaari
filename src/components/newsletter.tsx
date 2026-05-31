"use client";

import { useState } from "react";
import { Mail, Send, CheckCircle } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
  };

  return (
    <section className="relative overflow-hidden border-t border-border bg-deep-blue dark:bg-[#1a1a2e] py-20 px-4">
      {/* decorative circles */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/5 blur-2xl" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-gold-accent/10 blur-2xl" />

      <div className="container mx-auto max-w-2xl text-center relative z-10">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 mb-6">
          <Mail className="h-6 w-6 text-white" />
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          Maqaalo Cusub Hel Email-kaaga
        </h2>
        <p className="text-white/70 text-lg mb-8 max-w-md mx-auto">
          Geli email-kaaga si aad ugu heshid maqaallada cusub toos oo adiga laguugu soo diro.
        </p>

        {sent ? (
          <div className="flex items-center justify-center gap-3 text-white bg-white/10 rounded-2xl py-5 px-8 font-semibold text-lg">
            <CheckCircle className="h-6 w-6 text-green-400" />
            Waad ku mahadsan tahay! Xiriirka waa la diray.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@tusaale.so"
              className="flex-1 bg-white/10 border border-white/20 text-white placeholder:text-white/40 rounded-full px-6 py-4 focus:outline-none focus:border-gold-accent focus:bg-white/15 transition-all"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-gold-accent text-black font-bold px-8 py-4 rounded-full hover:scale-105 hover:shadow-lg hover:shadow-gold-accent/30 transition-all duration-200 shrink-0"
            >
              <Send className="h-4 w-4" />
              Diiwaan Geli
            </button>
          </form>
        )}

        <p className="text-white/40 text-xs mt-5">
          Spam malaha. Waa xor marka aad rabto in aad ka baxdo.
        </p>
      </div>
    </section>
  );
}
