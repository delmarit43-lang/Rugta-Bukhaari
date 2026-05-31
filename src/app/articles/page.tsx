import Link from "next/link";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import Image from "next/image";
import { getArticles } from "@/lib/data";

export const dynamic = "force-dynamic";

const CATEGORIES = ["Dhammaan", "Diinta", "Horumarinta Nafta", "Tarbiyadda", "Sooyaal", "Tiknoolajiyadda"];

export default async function ArticlesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const params = await searchParams;
  const activeCategory = params.category || "Dhammaan";
  const allArticles = await getArticles();
  
  const articles = activeCategory === "Dhammaan" 
    ? allArticles 
    : allArticles.filter(a => a.category === activeCategory);

  return (
    <div className="bg-background min-h-screen pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-black text-foreground tracking-tight uppercase mb-3">Maqaallada</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">Akhri, baadh, oo kala saar maqaallada cilmiga iyo aqoonta.</p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-border pb-6">
          {CATEGORIES.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <Link
                key={cat}
                href={cat === "Dhammaan" ? "/articles" : `/articles?category=${cat}`}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-all ${
                  isActive
                    ? "bg-deep-blue text-white border-deep-blue dark:bg-gold-accent dark:text-black dark:border-gold-accent shadow-md pointer-events-none"
                    : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </Link>
            );
          })}
        </div>

        {articles.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="bg-muted/40 border border-border rounded-3xl p-12 max-w-md">
              <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h2 className="text-xl font-bold text-foreground mb-2">Maqaallo Ma Jiraan Weli</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Maqaallada cusub dhawaan ayaa la daabici doonaa. Soo noqo berri!
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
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
                  
                  <div className="mt-auto pt-4 border-t border-border flex items-center justify-between text-sm">
                    <span className="font-semibold text-muted-foreground">Akhri Hadda</span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-deep-blue dark:group-hover:text-gold-accent group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
