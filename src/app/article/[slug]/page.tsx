import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SocialShare } from "@/components/social-share";
import { RelatedArticles } from "@/components/related-articles";
import { getArticleBySlug, getArticles, incrementViewCount } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function SingleArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const article = await getArticleBySlug(resolvedParams.slug);

  if (!article) {
    notFound();
  }

  // Record a read for stats tracking
  try {
    incrementViewCount(resolvedParams.slug); // Don't await, let it happen in background
  } catch (e) {}

  // Format date nicely
  const dateStr = new Date(article.createdAt).toLocaleDateString("so-SO", {
    year: "numeric", month: "long", day: "numeric"
  });

  // Fetch related articles (all articles except current, up to 3)
  const allArticles = await getArticles();
  const relatedArticles = allArticles.filter(a => a.id !== article.id).slice(0, 3);

  return (
    <div className="relative">
      <article className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-4xl">
        <Link href="/articles" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-10">
          <ArrowLeft className="mr-2 h-4 w-4" /> Ku noqo Maqaallada
        </Link>

        <header className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <span className="bg-deep-blue/10 dark:bg-gold-accent/10 text-deep-blue dark:text-gold-accent px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase">
              {article.category}
            </span>
            <span className="text-muted-foreground text-sm flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {article.readTime} akhris
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1] mb-8">
            {article.title}
          </h1>

          <div className="flex items-center justify-between border-y border-border py-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-deep-blue/20 dark:bg-gold-accent/20 flex items-center justify-center font-bold text-deep-blue dark:text-gold-accent">
                AB
              </div>
              <div>
                <p className="font-bold text-foreground text-lg">Admin Bukhaari</p>
                <p className="text-sm text-muted-foreground">La daabacay: {dateStr}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 hidden sm:flex">
                <SocialShare title={article.title} />
            </div>
          </div>
        </header>

        <div className="aspect-[21/9] w-full bg-muted rounded-2xl mb-12 relative overflow-hidden shadow-sm border border-border">
          {article.coverImage ? (
            <Image src={article.coverImage} alt={article.title} fill className="object-cover" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/10 to-gold-accent/10 flex items-center justify-center">
              <span className="text-deep-blue/30 text-2xl font-bold uppercase">{article.category}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Article Content */}
          <div className="lg:w-[70%] text-lg md:text-xl text-foreground leading-relaxed space-y-8">
            
            <div className="prose prose-lg dark:prose-invert max-w-none space-y-6 text-muted-foreground">
               {article.content.split('\n').map((paragraph, idx) => (
                 paragraph.trim() ? <p key={idx}>{paragraph}</p> : <br key={idx} />
               ))}
            </div>

            <hr className="my-10 border-border" />

            {/* Social Share bottom */}
            <div className="sm:hidden">
               <SocialShare title={article.title} />
               <hr className="my-10 border-border" />
            </div>

            {/* Related Articles Component now dynamic */}
            <RelatedArticles articles={relatedArticles} />
          </div>

          {/* Sidebar */}
          <div className="lg:w-[30%]">
            <div className="sticky top-24 bg-card border border-border rounded-2xl p-6">
              <h4 className="font-bold text-sm mb-4 text-foreground uppercase tracking-wider">Ku Saabsan Qoraaga</h4>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 bg-deep-blue/20 dark:bg-gold-accent/20 rounded-full flex items-center justify-center font-bold text-deep-blue dark:text-gold-accent">
                   AB
                </div>
                <div>
                  <h5 className="font-bold text-foreground">Admin Bukhaari</h5>
                  <p className="text-xs text-muted-foreground">Maamulaha Madasha</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                 Si joogto ah ugu xidhnow madasha si aad u heshid maqaalo iyo xogo muhiim ah.
              </p>
              <Link href="/about" className="block w-full text-center py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors text-foreground">
                Dhan Eeg Guud ahaan
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
