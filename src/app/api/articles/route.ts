import { NextResponse } from "next/server";
import { getArticles, Article } from "@/lib/data";
import fs from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";

const dataFile = path.join(process.cwd(), "data", "articles.json");

// ─── Security constants ──────────────────────────────────────
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];
const ALLOWED_EXTENSIONS = /\.(jpg|jpeg|png|webp|gif)$/i;
const ALLOWED_CATEGORIES = ["Diinta", "Horumarinta Nafta", "Tarbiyadda", "Sooyaal", "Tiknoolajiyadda", "Qoraal"];

// Admin whitelist — add your email here
const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "").split(",").map(e => e.trim().toLowerCase());

export async function GET() {
  const articles = await getArticles();
  return NextResponse.json(articles);
}

export async function POST(req: Request) {
  // ✅ AUTH GUARD
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Ogolaansho lama helin. Fadlan soo gal." }, { status: 401 });
  }

  // ✅ ADMIN EMAIL WHITELIST
  if (ADMIN_EMAILS.length > 0 && !ADMIN_EMAILS.includes(session.user.email.toLowerCase())) {
    return NextResponse.json({ error: "Adiga kuma ogolaansho admin in aad maqaal daabacdo." }, { status: 403 });
  }

  try {
    const formData = await req.formData();

    const title = ((formData.get("title") as string) || "").trim();
    const content = ((formData.get("content") as string) || "").trim();
    const category = (formData.get("category") as string) || "Qoraal";

    // ✅ INPUT VALIDATION
    if (!title || title.length < 3) {
      return NextResponse.json({ error: "Cinwaanka maqaalku waa inuu ka dheer yahay 3 xaraf." }, { status: 400 });
    }
    if (!content || content.length < 20) {
      return NextResponse.json({ error: "Qoraalka maqaalku waa inuu ka dheer yahay 20 xaraf." }, { status: 400 });
    }
    if (!ALLOWED_CATEGORIES.includes(category)) {
      return NextResponse.json({ error: "Qaybta dooratay ma ahan mid saxsan." }, { status: 400 });
    }

    let coverImageUrl = null;

    const file = formData.get("coverImage") as File | null;
    if (file && file.size > 0) {
      // ✅ FILE SIZE CHECK
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json({ error: "Sawirku waa ka weyn yahay 5MB. Fadlan sawir yar soo dooro." }, { status: 400 });
      }
      // ✅ FILE TYPE CHECK (MIME + extension)
      if (!ALLOWED_MIME_TYPES.includes(file.type)) {
        return NextResponse.json({ error: "Nooca sawirku ma ahan mid la aqbali karo (JPG, PNG, WEBP, GIF)." }, { status: 400 });
      }
      if (!ALLOWED_EXTENSIONS.test(file.name)) {
        return NextResponse.json({ error: "Nooca sawirku ma ahan mid la aqbali karo." }, { status: 400 });
      }

      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      const safeName = file.name.replace(/[^a-zA-Z0-9.\-]/g, '-');
      const fileName = `${Date.now()}-${safeName}`;
      const filePath = path.join(process.cwd(), "public", "uploads", fileName);
      await fs.writeFile(filePath, uint8Array);
      coverImageUrl = `/uploads/${fileName}`;
    }

    const safeSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

    // Estimate read time (avg 200 words/min)
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.max(1, Math.round(wordCount / 200));
    const readTime = `${minutes} daqiiqo`;

    const article: Article = {
      id: Date.now().toString(),
      title,
      slug: safeSlug || Date.now().toString(),
      content,
      coverImage: coverImageUrl,
      category,
      createdAt: new Date().toISOString(),
      readTime,
    };

    const articles = await getArticles();
    articles.unshift(article);
    await fs.writeFile(dataFile, JSON.stringify(articles, null, 2));

    revalidatePath("/");
    revalidatePath("/articles");

    return NextResponse.json({ success: true, slug: article.slug });
  } catch (error: any) {
    console.error("API Route Error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || String(error) },
      { status: 500 }
    );
  }
}
