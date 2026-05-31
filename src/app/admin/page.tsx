import { FileText, Users, Eye, TrendingUp, ShieldCheck } from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <ShieldCheck className="w-8 h-8 text-deep-blue dark:text-gold-accent" />
        <h1 className="text-3xl font-bold text-foreground">Xarunta Maamulka Rugta Bukhaari</h1>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-card border border-border p-6 rounded-xl shadow-sm hover:border-deep-blue/50 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">Maqaallada Madasha</h3>
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-deep-blue dark:text-blue-400">
              <FileText className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground">0</p>
          <p className="text-xs text-muted-foreground mt-2 flex items-center font-medium">
            <TrendingUp className="h-3 w-3 mr-1" /> 0 bishan
          </p>
        </div>

        <div className="bg-card border border-border p-6 rounded-xl shadow-sm hover:border-deep-blue/50 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">Akhristayaasha</h3>
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-indigo-600 dark:text-indigo-400">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground">0</p>
          <p className="text-xs text-muted-foreground mt-2 flex items-center font-medium">
            <TrendingUp className="h-3 w-3 mr-1" /> 0 bishan
          </p>
        </div>

        <div className="bg-card border border-border p-6 rounded-xl shadow-sm hover:border-deep-blue/50 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">Wadarta Booqashada</h3>
            <div className="p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-yellow-600 dark:text-yellow-400">
              <Eye className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground">0</p>
          <p className="text-xs text-muted-foreground mt-2 flex items-center font-medium">
            <TrendingUp className="h-3 w-3 mr-1" /> 0% kor u kac
          </p>
        </div>

        <div className="bg-card border border-border p-6 rounded-xl shadow-sm hover:border-deep-blue/50 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">Maqaallo Qabyo Ah</h3>
            <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400">
              <FileText className="h-5 w-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground">0</p>
          <p className="text-xs text-muted-foreground mt-2 font-medium">Sugaya in la tifaftiro</p>
        </div>
      </div>

    </div>
  );
}
