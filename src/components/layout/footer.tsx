import Link from "next/link";
import { BookOpen } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-4 mb-6 hover:opacity-80 transition-opacity">
              <div className="h-10 w-1 bg-deep-blue dark:bg-gold-accent rounded-full" />
              <div className="flex flex-col">
                <span className="text-2xl font-black text-foreground tracking-tight leading-none uppercase">Bukhaari</span>
                <span className="text-[10px] font-bold text-muted-foreground tracking-[0.3em] uppercase leading-none mt-1.5">Rugta Aqoonta</span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-6">
              Madal u gaar ah faafinta cilmiga, akhrinta maqaallada wax ku oolka ah, iyo isweydaarsiga fikradaha togan ee bulshada Soomaaliyeed.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/share/1CXtDGdVUx/" target="_blank" rel="noopener noreferrer" className="font-semibold text-muted-foreground hover:text-deep-blue dark:hover:text-gold-accent transition-colors">
                Facebook
              </a>
              <a href="#" className="font-semibold text-muted-foreground hover:text-deep-blue dark:hover:text-gold-accent transition-colors">
                Twitter
              </a>
              <a href="#" className="font-semibold text-muted-foreground hover:text-deep-blue dark:hover:text-gold-accent transition-colors">
                Instagram
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">Waaxyaha</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/articles?category=Diinta" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Diinta
                </Link>
              </li>
              <li>
                <Link href="/articles?category=Horumarinta%20Nafta" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Horumarinta Nafta
                </Link>
              </li>
              <li>
                <Link href="/articles?category=Tarbiyadda" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Tarbiyadda
                </Link>
              </li>
              <li>
                <Link href="/articles?category=Sooyaal" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Sooyaal
                </Link>
              </li>
              <li>
                <Link href="/articles?category=Tiknoolajiyadda" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Tiknoolajiyadda
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Ku Saabsan</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Yaan Nahay?
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Nala Soo Xiriir
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Shuruudaha
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-sm text-muted-foreground hover:text-gold-accent transition-colors">
                  Barta Maamulka
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Rugta Bukhaari. Dhammaan xuquuqdu waa dhowran tahay.
          </p>

        </div>
      </div>
    </footer>
  );
}
