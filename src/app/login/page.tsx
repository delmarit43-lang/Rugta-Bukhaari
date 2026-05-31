"use client";

import { signIn } from "next-auth/react";
import { ChevronLeft } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      {/* Back to Home */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute top-8 left-8"
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          Bogga Hore
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[400px] space-y-8"
      >
        {/* Logo */}
        <div className="flex flex-col items-center text-center">
          <div className="h-16 w-1 bg-deep-blue dark:bg-gold-accent rounded-full mb-6" />
          <h1 className="text-4xl font-black text-foreground tracking-tighter uppercase mb-2">BUKHAARI</h1>
          <p className="text-sm font-bold text-muted-foreground tracking-[0.3em] uppercase">Rugta Aqoonta</p>
        </div>

        <div className="bg-card border border-border p-8 rounded-3xl shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-xl font-bold text-foreground">Ku Soo Dhawaaw</h2>
            <p className="text-sm text-muted-foreground">Account-kaaga Google ku soo gal si aad u sii wadato.</p>
          </div>

          <button
            onClick={() => signIn("google", { callbackUrl: "/admin" })}
            className="w-full flex items-center justify-center gap-3 bg-foreground text-background font-bold py-4 rounded-2xl hover:opacity-90 transition-all shadow-lg active:scale-[0.98]"
          >
            {/* Google logo SVG */}
            <svg className="h-5 w-5 flex-shrink-0" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Google ku soo gal
          </button>

          <p className="text-center text-[10px] text-muted-foreground leading-relaxed px-4">
            Adoo gelaya ayaad ogolaanaysaa Shuruudaha Adeegga iyo Siyaasadda Khaaska ah ee Rugta Bukhaari.
          </p>
        </div>

        <div className="text-center">
          <Link href="/about" className="text-xs font-semibold text-muted-foreground hover:text-deep-blue dark:hover:text-gold-accent transition-colors">
            Ma u baahan tahay caawimaad?
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
