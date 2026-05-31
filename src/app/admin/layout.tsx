import Link from "next/link";
import { LayoutDashboard, FileText, Users, Settings, LogOut, BookOpen } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border hidden md:flex flex-col h-screen sticky top-0">
        <div className="p-6 border-b border-border flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-deep-blue dark:text-gold-accent" />
          <span className="text-xl font-bold tracking-tight text-foreground">Admin<span className="text-deep-blue dark:text-gold-accent">Panel</span></span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium bg-deep-blue/10 text-deep-blue dark:bg-gold-accent/10 dark:text-gold-accent">
            <LayoutDashboard className="h-4 w-4" /> Sawir Guud
          </Link>
          <Link href="/admin/articles" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-soft-gray dark:hover:bg-gray-800 transition-colors">
            <FileText className="h-4 w-4" /> Maqaallada
          </Link>
          <Link href="/admin/users" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-soft-gray dark:hover:bg-gray-800 transition-colors">
            <Users className="h-4 w-4" /> Isticmaalayaasha
          </Link>
          <div className="pt-4 mt-4 border-t border-border">
            <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-soft-gray dark:hover:bg-gray-800 transition-colors">
              <Settings className="h-4 w-4" /> Nidaaminta
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-border">
          <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
            <LogOut className="h-4 w-4" /> Ka Bax
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 sticky top-0 z-10 md:hidden">
          <BookOpen className="h-6 w-6 text-deep-blue dark:text-gold-accent" />
          {/* Mobile menu button would go here */}
        </header>
        
        <div className="flex-1 p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
