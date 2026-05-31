import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Article } from "@/lib/data";

export function RelatedArticles({ articles }: { articles: Article[] }) {
  if (!articles || articles.length === 0) {
    return null;
  }

  return (
    <section className="mt-16 pt-12 border-t border-border">
      <div className="flex items-end justify-between mb-8">
        <h3 className="text-2xl font-extrabold text-foreground tracking-tight">
          Maqaallo Sidoo Kale Ku Xiiso Gelin Kara
        </h3>
        <Link
          href="/articles"
          className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 uppercase tracking-wider"
        >
          Dhammaan <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((article) => (
          <Link
            key={article.id}
            href={`/article/${article.slug}`}
            className="group relative bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
          >
            {/* top accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-deep-blue dark:bg-gold-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-400 rounded-t-2xl" />

            <div className="mb-4">
              <span className="inline-block bg-deep-blue/10 dark:bg-gold-accent/10 text-deep-blue dark:text-gold-accent text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {article.category}
              </span>
            </div>

            <h4 className="font-bold text-foreground leading-snug mb-4 group-hover:text-deep-blue dark:group-hover:text-gold-accent transition-colors line-clamp-2">
              {article.title}
            </h4>

            <div className="flex items-center gap-1.5 text-muted-foreground text-xs mt-auto pt-4 border-t border-border">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
