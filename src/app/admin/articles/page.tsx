import Link from "next/link";
import { Plus, Edit, Trash2, Search, Filter } from "lucide-react";

export default function AdminArticlesPage() {
  const mockupArticles: any[] = [];

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Maqaallada</h1>
          <p className="text-muted-foreground mt-1">Halkan waxaad ku maamuli kartaa dhammaan maqaallada madasha Rugta Bukhaari.</p>
        </div>
        <Link 
          href="/admin/articles/new" 
          className="bg-deep-blue hover:bg-blue-800 dark:bg-gold-accent dark:hover:bg-yellow-500 text-white dark:text-black px-4 py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Ku Dar Maqaal Cusub
        </Link>
      </div>

      {/* Filters and Search */}
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm flex flex-col md:flex-row gap-4 justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Raadi maqaal..." 
            className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-deep-blue/50 text-sm"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
            <Filter className="w-4 h-4" /> Kala shaandhee
          </button>
        </div>
      </div>

      {/* Articles Table */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-6 py-4 font-semibold">Cinwaan</th>
                <th className="px-6 py-4 font-semibold">Qoraa</th>
                <th className="px-6 py-4 font-semibold">Qaybta</th>
                <th className="px-6 py-4 font-semibold">Taariikh</th>
                <th className="px-6 py-4 font-semibold">Xaalad</th>
                <th className="px-6 py-4 font-semibold text-right">Tallaabo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {mockupArticles.length > 0 ? (
                mockupArticles.map((article) => (
                  <tr key={article.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 text-foreground font-medium">
                      <span className="truncate max-w-[250px] inline-block">{article.title}</span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{article.author}</td>
                    <td className="px-6 py-4">
                       <span className="text-xs font-bold text-muted-foreground px-2 py-1 bg-muted border border-border rounded-md">{article.cat}</span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{article.date}</td>
                    <td className="px-6 py-4">
                       {article.status === "La Baahiyay" ? (
                        <span className="bg-green-100 text-green-700 font-bold px-2 py-1 rounded text-[10px] uppercase tracking-wider dark:bg-green-900/30 dark:text-green-400">{article.status}</span>
                      ) : article.status === "Qabyo" ? (
                        <span className="bg-yellow-100 text-yellow-700 font-bold px-2 py-1 rounded text-[10px] uppercase tracking-wider dark:bg-yellow-900/30 dark:text-yellow-400">{article.status}</span>
                      ) : (
                        <span className="bg-blue-100 text-blue-700 font-bold px-2 py-1 rounded text-[10px] uppercase tracking-wider dark:bg-blue-900/30 dark:text-blue-400">{article.status}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 flex justify-end gap-3">
                      <button className="text-muted-foreground p-1.5 rounded-lg hover:bg-muted hover:text-deep-blue dark:hover:text-gold-accent transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-muted-foreground p-1.5 rounded-lg hover:bg-muted hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                    Weli ma jiraan maqaallo lagu daray madasha.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */ }
        <div className="p-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
          <span>Muujinaya 0 ee 0 maqaal</span>
          <div className="flex gap-1 font-medium">
            <button className="px-3 py-1 border border-border rounded opacity-50 cursor-not-allowed" disabled>Hore</button>
            <button className="px-3 py-1 border border-border rounded opacity-50 cursor-not-allowed" disabled>Xiga</button>
          </div>
        </div>
      </div>
    </div>
  );
}
