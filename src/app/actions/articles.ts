"use server";

import fs from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import { getArticles, Article } from "@/lib/data";

const dataFile = path.join(process.cwd(), "data", "articles.json");

export async function createArticle(formData: FormData) {
  try {
    const title = (formData.get("title") as string) || "Maqaal Cusub";
    const content = (formData.get("content") as string) || "";
    const category = (formData.get("category") as string) || "Qoraal";
    let coverImageUrl = null;

    const file = formData.get("coverImage") as File | null;
    if (file && file.size > 0) {
      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      const safeName = file.name.replace(/[^a-zA-Z0-9.\-]/g, '-');
      const fileName = `${Date.now()}-${safeName}`;
      const filePath = path.join(process.cwd(), "public", "uploads", fileName);
      await fs.writeFile(filePath, uint8Array);
      coverImageUrl = `/uploads/${fileName}`;
    }

    const safeSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

    const article: Article = {
      id: Date.now().toString(),
      title,
      slug: safeSlug || Date.now().toString(),
      content,
      coverImage: coverImageUrl,
      category,
      createdAt: new Date().toISOString(),
      readTime: "5 daqiiqo"
    };

    const articles = await getArticles();
    articles.unshift(article);
    await fs.writeFile(dataFile, JSON.stringify(articles, null, 2));

    revalidatePath("/");
    revalidatePath("/articles");
    
    return { success: true, slug: article.slug };
  } catch (error: any) {
    console.error("Error creating article:", error);
    return { 
      success: false, 
      error: error?.message || String(error),
      stack: error?.stack 
    };
  }
}
