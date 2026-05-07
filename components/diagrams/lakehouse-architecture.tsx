"use client"

import { Database, Server, Shield, BookOpen, CheckCircle, Layers, BarChart3, AppWindow, ArrowDown } from "lucide-react"

export function LakehouseArchitectureDiagram() {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="bg-card border border-border rounded-xl p-4 flex-1 flex flex-col">
        {/* Vertical Layout: Top to Bottom */}
        <div className="flex flex-col items-center gap-2 flex-1 justify-between">
          
          {/* Row 1: Data Sources */}
          <div className="w-full">
            <span className="text-xs font-semibold text-muted-foreground block text-center mb-2">Sources de Données</span>
            <div className="flex justify-center gap-2">
              {["ERP", "CRM", "APIs", "IoT", "Files"].map((source) => (
                <div key={source} className="bg-slate-100 dark:bg-slate-800 rounded-lg p-2 text-center border border-slate-300 dark:border-slate-600 w-16">
                  <Database className="w-5 h-5 mx-auto mb-0.5 text-slate-600 dark:text-slate-400" />
                  <span className="text-[10px] font-medium text-slate-700 dark:text-slate-300">{source}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Arrow Down */}
          <ArrowDown className="w-5 h-5 text-primary shrink-0" />

          {/* Row 2: Medallion Architecture with Cross-cutting */}
          <div className="w-full">
            <span className="text-sm font-semibold text-muted-foreground block text-center mb-3">Architecture Medallion</span>
            <div className="flex gap-4">
              {/* Medallion Layers */}
              <div className="flex-1 flex gap-3">
                {/* Bronze */}
                <div className="flex-1 bg-amber-100 dark:bg-amber-900/30 rounded-xl p-4 border-2 border-amber-400 dark:border-amber-600">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center">
                      <Layers className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-amber-800 dark:text-amber-300">BRONZE</span>
                  </div>
                  <p className="text-xs text-amber-700 dark:text-amber-400">Données brutes</p>
                  <p className="text-xs text-amber-600 dark:text-amber-500">Ingestion as-is</p>
                </div>
                
                {/* Silver */}
                <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-xl p-4 border-2 border-slate-400 dark:border-slate-500">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-slate-500 flex items-center justify-center">
                      <Layers className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-slate-700 dark:text-slate-200">SILVER</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">Données nettoyées</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Validation</p>
                </div>
                
                {/* Gold */}
                <div className="flex-1 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl p-4 border-2 border-yellow-500 dark:border-yellow-600">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center">
                      <Layers className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-yellow-800 dark:text-yellow-300">GOLD</span>
                  </div>
                  <p className="text-xs text-yellow-700 dark:text-yellow-400">Données agrégées</p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-500">Business-ready</p>
                </div>
              </div>

              {/* Cross-cutting concerns - Vertical bar */}
              <div className="flex flex-col gap-2 w-28">
                <span className="text-xs font-semibold text-muted-foreground text-center">Transverse</span>
                <div className="flex-1 bg-purple-100 dark:bg-purple-900/30 rounded-lg p-2 text-center border border-purple-300 dark:border-purple-700">
                  <BookOpen className="w-5 h-5 mx-auto mb-1 text-purple-600 dark:text-purple-400" />
                  <span className="text-[10px] font-medium text-purple-700 dark:text-purple-300">Data Catalogue</span>
                </div>
                <div className="flex-1 bg-green-100 dark:bg-green-900/30 rounded-lg p-2 text-center border border-green-300 dark:border-green-700">
                  <CheckCircle className="w-5 h-5 mx-auto mb-1 text-green-600 dark:text-green-400" />
                  <span className="text-[10px] font-medium text-green-700 dark:text-green-300">Data Quality</span>
                </div>
                <div className="flex-1 bg-red-100 dark:bg-red-900/30 rounded-lg p-2 text-center border border-red-300 dark:border-red-700">
                  <Shield className="w-5 h-5 mx-auto mb-1 text-red-600 dark:text-red-400" />
                  <span className="text-[10px] font-medium text-red-700 dark:text-red-300">Sécurité</span>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow Down */}
          <ArrowDown className="w-8 h-8 text-primary" />

          {/* Row 3: Data Mesh with Starburst */}
          <div className="w-full">
            <span className="text-sm font-semibold text-muted-foreground block text-center mb-3">Data Mesh</span>
            <div className="bg-blue-100 dark:bg-blue-900/30 rounded-xl p-4 border-2 border-blue-400 dark:border-blue-600">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Server className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                <span className="font-bold text-xl text-blue-800 dark:text-blue-300">Starburst</span>
              </div>
              <div className="flex justify-center gap-3">
                {["Sales", "Finance", "Marketing", "Ops"].map((product) => (
                  <div key={product} className="bg-white dark:bg-blue-800 rounded-lg px-4 py-2 border border-blue-300 dark:border-blue-500">
                    <span className="text-xs font-medium text-blue-700 dark:text-blue-300">Data Product {product}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Arrow Down */}
          <ArrowDown className="w-8 h-8 text-primary" />

          {/* Row 4: Exposition */}
          <div className="w-full">
            <span className="text-sm font-semibold text-muted-foreground block text-center mb-3">Exposition</span>
            <div className="flex justify-center gap-4">
              <div className="bg-primary/10 rounded-xl p-4 text-center border border-primary/30 w-36">
                <BarChart3 className="w-8 h-8 mx-auto mb-2 text-primary" />
                <span className="text-sm font-bold text-primary">Dashboards</span>
                <p className="text-xs text-muted-foreground">Power BI, Tableau</p>
              </div>
              <div className="bg-primary/10 rounded-xl p-4 text-center border border-primary/30 w-36">
                <AppWindow className="w-8 h-8 mx-auto mb-2 text-primary" />
                <span className="text-sm font-bold text-primary">Data Apps</span>
                <p className="text-xs text-muted-foreground">Applications métier</p>
              </div>
              <div className="bg-primary/10 rounded-xl p-4 text-center border border-primary/30 w-36">
                <Server className="w-8 h-8 mx-auto mb-2 text-primary" />
                <span className="text-sm font-bold text-primary">APIs</span>
                <p className="text-xs text-muted-foreground">REST, GraphQL</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
