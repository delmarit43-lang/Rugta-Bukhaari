import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { v2 as cloudinary } from "cloudinary";
import { auth } from "@/auth";

// ─── Cloudinary config ──────────────────────────────────────
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ─── Security constants ─────────────────────────────────────
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];
const ALLOWED_EXTENSIONS = /\.(jpg|jpeg|png|webp|gif)$/i;
const ALLOWED_CATEGORIES = ["Diinta", "Horumarinta Nafta", "Tarbiyadda", "Sooyaal", "Tiknoolajiyadda", "Qoraal"];

const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "").split(",").map(e => e.trim().toLowerCase());

export async function GET() {
  const articles = await prisma.article.findMany({
    orderBy: { createdAt: "desc" },
  });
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
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json({ error: "Sawirku waa ka weyn yahay 5MB. Fadlan sawir yar soo dooro." }, { status: 400 });
      }
      if (!ALLOWED_MIME_TYPES.includes(file.type) || !ALLOWED_EXTENSIONS.test(file.name)) {
        return NextResponse.json({ error: "Nooca sawirku ma ahan mid la aqbali karo." }, { status: 400 });
      }

      // ── Upload to Cloudinary ────────────────────────────────
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      coverImageUrl = await new Promise<string>((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { folder: "bukhaari_articles" }, // Save neatly in a folder
          (error, result) => {
            if (error || !result) reject(error || "Upload failed");
            else resolve(result.secure_url);
          }
        ).end(buffer);
      });
    }

    const safeSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
    
    // Auto generate unique slug if duplicate
    let finalSlug = safeSlug;
    let counter = 1;
    while (await prisma.article.findUnique({ where: { slug: finalSlug } })) {
      finalSlug = `${safeSlug}-${counter}`;
      counter++;
    }

    const wordCount = content.split(/\s+/).length;
    const minutes = Math.max(1, Math.round(wordCount / 200));
    const readTime = `${minutes} daqiiqo`;

    // ── Insert into DB ────────────────────────────────────────
    const article = await prisma.article.create({
      data: {
        title,
        slug: finalSlug,
        content,
        coverImage: coverImageUrl,
        category,
        readTime,
      },
    });

    return NextResponse.json({ success: true, slug: article.slug });
  } catch (error: any) {
    console.error("API Route Error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || String(error) },
      { status: 500 }
    );
  }
}
