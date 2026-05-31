import { prisma } from "./prisma";

export type Article = {
  id: string;
  title: string;
  slug: string;
  content: string;
  coverImage: string | null;
  category: string;
  createdAt: string;
  readTime: string;
  viewCount?: number;
};

// Map Prisma row to expected frontend Article type
function mapArticle(dbArticle: any): Article {
  return {
    ...dbArticle,
    createdAt: dbArticle.createdAt.toISOString(),
  };
}

export async function getArticles(): Promise<Article[]> {
  try {
    const articles = await prisma.article.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    });
    return articles.map(mapArticle);
  } catch (error) {
    console.error("Prisma error fetching articles:", error);
    return [];
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  try {
    const article = await prisma.article.findUnique({
      where: { slug },
    });
    return article ? mapArticle(article) : null;
  } catch (e) {
    return null;
  }
}

export async function getTotalViews(): Promise<number> {
  try {
    const result = await prisma.article.aggregate({
      _sum: { viewCount: true },
    });
    return result._sum.viewCount || 0;
  } catch (error) {
    return 0; 
  }
}

export async function incrementViewCount(slug: string): Promise<void> {
  if (!slug) return;
  try {
    await prisma.article.update({
      where: { slug },
      data: { viewCount: { increment: 1 } },
    });
  } catch (error) {
    console.error("Failed to update views:", error);
  }
}
