import fs from "fs/promises";
import path from "path";

export type Article = {
  id: string;
  title: string;
  slug: string;
  content: string;
  coverImage: string | null;
  category: string;
  createdAt: string;
  readTime: string;
};

const dataFile = path.join(process.cwd(), "data", "articles.json");

export async function getArticles(): Promise<Article[]> {
  try {
    const data = await fs.readFile(dataFile, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const articles = await getArticles();
  return articles.find((a) => a.slug === slug) || null;
}

const statsFile = path.join(process.cwd(), "data", "stats.json");

export async function getTotalViews(): Promise<number> {
  try {
    const data = await fs.readFile(statsFile, "utf-8");
    const parsed = JSON.parse(data);
    return parsed.views || 0;
  } catch (error) {
    return 0; // If file doesn't exist yet
  }
}

export async function incrementViewCount(): Promise<void> {
  try {
    let views = await getTotalViews();
    views += 1;
    await fs.writeFile(statsFile, JSON.stringify({ views }, null, 2));
  } catch (error) {
    console.error("Failed to update views:", error);
  }
}
