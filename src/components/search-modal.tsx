"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Search, X, ArrowRight, BookOpen, Clock } from "lucide-react";
import { Article } from "@/lib/data";
import Link from "next/link";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Article[]>([]);
  const [allArticles, setAllArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load articles once when modal opens
  useEffect(() => {
    if (open && allArticles.length === 0) {
      setLoading(true);
      fetch("/api/articles")
        .then(r => r.json())
        .then((data: Article[]) => {
          setAllArticles(Array.isArray(data) ? data : []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setQuery("");
      setResults([]);
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Filter articles on query change
  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase();
    const filtered = allArticles.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q)
    );
    setResults(filtered.slice(0, 6));
  }, [query, allArticles]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-16 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-background border border-border rounded-2xl shadow-2xl overflow-hidden"
        style={{ animation: "slideDown 0.18s ease" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Row */}
        <div className="flex items-center gap-3 px-5 py-4">
          <Search className="h-5 w-5 text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Raadi maqaallo, qeybta…"
            className="flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery("")} className="h-7 w-7 flex items-center justify-center rounded-lg hover:bg-muted transition-colors">
              <X className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
          )}
          <button
            onClick={onClose}
            className="h-7 w-7 flex items-center justify-center rounded-lg hover:bg-muted transition-colors ml-1"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>

        <div className="border-t border-border" />

        {/* Results */}
        <div className="max-h-[380px] overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center py-10 gap-2 text-muted-foreground text-sm">
              <div className="h-4 w-4 border-2 border-muted-foreground border-t-transparent rounded-full animate-spin" />
              Waa la rarayo…
            </div>
          ) : query.length < 2 ? (
            <div className="flex flex-col items-center py-10 text-center text-muted-foreground gap-2">
              <Search className="h-7 w-7 opacity-25" />
              <p className="text-sm">Ku qor cinwaanka maqaalka…</p>
            </div>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center py-10 text-center text-muted-foreground gap-2">
              <BookOpen className="h-7 w-7 opacity-25" />
              <p className="text-sm">Ma jiro natiijo u dhiganta <strong className="text-foreground">"{query}"</strong></p>
            </div>
          ) : (
            <ul>
              {results.map((r, i) => (
                <li key={r.id}>
                  <Link
                    href={`/article/${r.slug}`}
                    className="flex items-center gap-4 px-5 py-3.5 hover:bg-muted/60 transition-colors group"
                    onClick={onClose}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground group-hover:text-deep-blue dark:group-hover:text-gold-accent transition-colors truncate">
                        {r.title}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{r.category}</span>
                        <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                          <Clock className="h-3 w-3" /> {r.readTime}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform shrink-0" />
                  </Link>
                  {i < results.length - 1 && <div className="mx-5 border-b border-border/50" />}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer hint */}
        <div className="px-5 py-2.5 border-t border-border bg-muted/30 flex items-center gap-4 text-[11px] text-muted-foreground">
          <span><kbd className="px-1.5 py-0.5 bg-border rounded text-[10px] font-mono">ESC</kbd> xir</span>
          <span><kbd className="px-1.5 py-0.5 bg-border rounded text-[10px] font-mono">↵</kbd> fur</span>
          {results.length > 0 && <span className="ml-auto">{results.length} natiijo</span>}
        </div>
      </div>

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-12px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0)    scale(1); }
        }
      `}</style>
    </div>
  );
}
