import Link from "next/link";
import { ArrowRight, BookOpen, Pen, Users, Clock } from "lucide-react";
import Image from "next/image";
import { getArticles, getTotalViews } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const articles = await getArticles();
  const recentArticles = articles.slice(0, 3); // Get top 3

  const totalArticles = articles.length;
  // Read absolute actual reads
  let globalReads = await getTotalViews(); 
  // Add a base start offset just to look active initially, then scale via reality
  const displayReaders = Math.max(0, globalReads); 
  
  const STATS = [
    { label: "Maqaallo", value: totalArticles.toString(), icon: BookOpen },
    { label: "Akhristayaasha", value: displayReaders.toString(), icon: Users },
    { label: "Qoraallo Cusub", value: "Toddobaad walba", icon: Pen },
  ];

  return (
    <div className="bg-background font-sans">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-border">
        {/* Decorative background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-deep-blue/30 to-transparent dark:via-gold-accent/30" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-24 md:py-36 relative">
          <div className="max-w-3xl">


            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-foreground leading-[1.05] mb-8">
              Rugta{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-deep-blue dark:text-gold-accent">
                  Bukhaari
                </span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="8"
                  viewBox="0 0 200 8"
                  fill="none"
                >
                  <path
                    d="M1 5.5C50 2 100 1 199 5.5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="text-deep-blue/40 dark:text-gold-accent/40"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-10 max-w-2xl">
              Halkan waxaad ku heli doontaa maqaallo cilmi ah, qoraallo tarbiyadeed, iyo fikrado ku dhisan Diinta Islaamka iyo kobcinta bulshada Soomaaliyeed.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/articles"
                className="inline-flex items-center gap-2 bg-deep-blue dark:bg-gold-accent text-white dark:text-black px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Akhri Maqaallada
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border border-border px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-muted transition-all duration-300"
              >
                Nagu Saabsan
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ── Stats ── */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
          <div className="grid grid-cols-3 gap-8">
            {STATS.map(({ label, value, icon: Icon }) => (
              <div key={label} className="text-center">
                <Icon className="h-6 w-6 mx-auto mb-3 text-deep-blue dark:text-gold-accent opacity-70" />
                <div className="text-3xl font-black text-foreground mb-1">{value}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Articles area ── */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-16 pb-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-black text-foreground tracking-tight uppercase">Maqaallada Ugu Dambeeyay</h2>
            <div className="w-16 h-1 bg-deep-blue dark:bg-gold-accent mt-3 rounded-full" />
          </div>
          <Link href="/articles" className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider flex items-center gap-1">
            Dhammaan <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {recentArticles.length === 0 ? (
          <div className="py-24 flex flex-col items-center justify-center text-center border-2 border-dashed border-border rounded-3xl bg-muted/40 dark:bg-card/40">
            <BookOpen className="h-12 w-12 text-muted-foreground/40 mb-4" />
            <h3 className="text-2xl font-extrabold text-muted-foreground/60 mb-3 tracking-tight uppercase">Maqaallo Ma Jiraan</h3>
            <p className="text-muted-foreground text-base max-w-sm">Dhowaan ayaynu soo gelin doonnaa qoraallo xiiso leh. Fadlan dib ugu soo laabo!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentArticles.map((article) => (
              <Link href={`/article/${article.slug}`} key={article.id} className="group flex flex-col bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-full aspect-[16/10] bg-muted relative overflow-hidden">
                  {article.coverImage ? (
                    <Image src={article.coverImage} alt={article.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/10 to-gold-accent/10 flex items-center justify-center">
                      <BookOpen className="h-10 w-10 text-muted-foreground/30" />
                    </div>
                  )}
                  <div className="absolute top-4 left-4 bg-background/80 backdrop-blur text-foreground text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                    {article.category}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs font-semibold uppercase tracking-wider mb-3">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </div>
                  
                  <h3 className="text-xl font-extrabold text-foreground mb-3 leading-snug group-hover:text-deep-blue dark:group-hover:text-gold-accent transition-colors line-clamp-3">
                    {article.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-6">
                    {article.content}
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-border flex items-center justify-between text-sm">
                    <span className="font-semibold text-muted-foreground">Akhri Hadda</span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-deep-blue dark:group-hover:text-gold-accent group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
