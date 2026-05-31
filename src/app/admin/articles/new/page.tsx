"use client";

import { useState, useRef } from "react";
import { ArrowLeft, Save, Send, Image as ImageIcon, Type, LayoutList, ListOrdered, Link as LinkIcon, Bold, Italic, Underline, X, Loader2, CheckCircle2 } from "lucide-react";
import NextLink from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function NewArticlePage() {
  const [coverImagePreview, setCoverImagePreview] = useState<string | null>(null);
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [isPublishing, setIsPublishing] = useState(false);
  const [published, setPublished] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverImageFile(file);
      setCoverImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCoverImagePreview(null);
    setCoverImageFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const publishArticle = async () => {
    if (!title || !content) return alert("Fadlan qor cinwaan iyo nuxurka maqaalka!");
    
    setIsPublishing(true);
    
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("category", category);
    if (coverImageFile) {
      formData.append("coverImage", coverImageFile);
    }

    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        body: formData,
      });
      
      const result = await res.json();
      
      if (!res.ok || result.error) {
        setIsPublishing(false);
        console.error("API Error:", result.error);
        alert(`Khalad: ${result.error || "Cilad aan la garanayn ayaa dhacday"}`);
        return;
      }
      
      setIsPublishing(false);
      setPublished(true);
      setTimeout(() => router.push("/admin/articles"), 1500);
    } catch (error: any) {
      console.error("Fetch Error:", error);
      setIsPublishing(false);
      alert(`Cillad ayaa dhacday: Fariin lama gaarsiin karin server-ka. Hubi in Next.js Server uu shaqaynayo.`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto relative">
      {isPublishing && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-card p-8 rounded-2xl shadow-xl border border-border flex flex-col items-center gap-4">
            <Loader2 className="h-10 w-10 text-deep-blue dark:text-gold-accent animate-spin" />
            <h2 className="text-xl font-bold">Waa la baahinayaa...</h2>
          </div>
        </div>
      )}

      {published && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in">
          <div className="bg-card p-8 rounded-2xl shadow-xl border border-border flex flex-col items-center gap-4 text-center">
            <div className="h-16 w-16 bg-green-100 dark:bg-green-900/30 rounded-full flex justify-center items-center">
              <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-500" />
            </div>
            <h2 className="text-2xl font-bold">Si Wacan Loo Baahiyay!</h2>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <NextLink href="/admin/articles" className="p-2 rounded-full hover:bg-muted transition-colors">
            <ArrowLeft className="h-5 w-5 text-muted-foreground" />
          </NextLink>
          <h1 className="text-2xl font-bold text-foreground">Maqaal Qorid</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
            <Save className="h-4 w-4" /> Kaydi
          </button>
          <button 
            onClick={publishArticle}
            disabled={isPublishing || published}
            className="flex items-center gap-2 px-6 py-2 bg-deep-blue text-white rounded-lg text-sm font-medium hover:bg-deep-blue/90 shadow-sm transition-all active:scale-95 disabled:opacity-50"
          >
            <Send className="h-4 w-4" /> Baahi 
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Editor */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <input 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Cinwaanka Maqaalka halkan ku qor..." 
              className="w-full text-3xl font-extrabold bg-transparent border-0 focus:ring-0 outline-none placeholder-muted-foreground mb-6"
            />
            
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full min-h-[400px] text-lg bg-transparent border-0 focus:ring-0 outline-none resize-y placeholder-muted-foreground/60 border-t border-border pt-6"
              placeholder="Bilaab sheekada ama qorida maqaalkaaga halkan..."
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-foreground mb-4">Muqaalka Muhiimka ah</h3>
            <label className="aspect-video w-full border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer relative overflow-hidden group">
              <input type="file" accept="image/*" onChange={handleImageChange} ref={fileInputRef} className="hidden" />
              {coverImagePreview ? (
                <>
                  <Image src={coverImagePreview} alt="Cover Preview" fill className="object-cover" />
                  <button onClick={removeImage} className="absolute top-2 right-2 bg-black/50 hover:bg-black/80 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <>
                  <ImageIcon className="h-8 w-8 mb-2 opacity-50 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">Soo geli sawir</span>
                </>
              )}
            </label>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-foreground mb-4">Mawduuca (Category)</h3>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-background border border-border rounded-lg px-4 py-2 text-sm outline-none">
              <option value="">Dooro Mawduuc</option>
              <option value="Diinta">Diinta</option>
              <option value="Tiknoolajiyadda">Tiknoolajiyadda</option>
              <option value="Suugaan">Suugaan</option>
              <option value="Horumarinta Nafta">Horumarinta Nafta</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
