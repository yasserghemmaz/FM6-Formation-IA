"use client"

import { motion } from "framer-motion"

import { MessageSquare, ArrowRight, AlertTriangle, Zap, CheckCircle2, Download } from "lucide-react"

const pipeline = ["Prétraitement", "Détection langue", "Modèle NLP", "Règles routage", "Notification", "Dashboard"]

const taxonomy = {
  nature: ["Prestation (remboursement, délai paiement)", "Administrative (changement données, affiliation)", "Qualité de service (accueil, délais réponse)", "Technique (portail, accès espace adhérent)", "Demande d'information (FAQ)"],
  entite: ["EAR locale (traitement autonome)", "Direction des Prestations (siège)", "Direction des SI (problème technique)", "Service Juridique (contentieux)", "Direction Générale (cas sensibles)"],
  priorite: [
    { level: "P1 — Urgent", criteria: "Délai > 50j ou montant > seuil ou risque médiatique", sla: "< 48h", color: "bg-red-50 border-red-200 text-red-700" },
    { level: "P2 — Standard", criteria: "Réclamation dans les délais normaux", sla: "< 10j", color: "bg-yellow-50 border-yellow-200 text-yellow-700" },
    { level: "P3 — Informatif", criteria: "Demande d'information, pas d'impact droits", sla: "< 15j", color: "bg-green-50 border-green-200 text-green-700" },
  ],
}

const kpis = [
  { value: "> 90%", label: "Précision classification" },
  { value: "< 5 sec", label: "Délai de routage" },
  { value: "< 10j", label: "Objectif délai traitement" },
]

export function Module4NlpDetailSection() {
  return (
    <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 bg-animate-gradient opacity-[0.02]" />
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5, staggerChildren: 0.1 }} 
        className="container mx-auto px-6 py-12 flex-1 flex flex-col justify-center relative z-10"
      >
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="gradient-mobiblanc text-[#FBFBFB] px-4 py-1.5 pill text-sm font-semibold">
              Module 4 — 1h15 — 11h25 à 12h40
            </span>
            <span className="border border-[#191919]/20 text-[#191919]/60 px-3 py-1.5 pill text-xs">Co-conception</span>
          </div>
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-12 rounded-2xl gradient-mobiblanc flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-[#FBFBFB]" />
            </div>
            <div>
              <span className="text-xs bg-[#4353FF]/10 text-[#4353FF] px-2 py-0.5 rounded-full">Atelier A</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#191919]">NLP : Classification &amp; Routage</h2>
            </div>
          </div>
          <p className="text-lg text-[#191919]/70">Co-conception d&apos;un moteur de classification automatique des réclamations FM6</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left — Taxonomie */}
          <div className="space-y-4">
            <h3 className="font-bold text-[#191919] mb-2">Taxonomie de classification — 3 dimensions</h3>

            {/* Nature */}
            <div className="bg-[#FBFBFB] border border-[#EF5A00]/20 rounded-2xl p-4 shadow-sm">
              <p className="text-xs font-bold text-[#EF5A00] uppercase tracking-wide mb-3">Dimension 1 — Nature</p>
              <div className="space-y-1">
                {taxonomy.nature.map((n, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#EF5A00]" />
                    <span className="text-xs text-[#191919]/80">{n}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Entité */}
            <div className="bg-[#FBFBFB] border border-[#4353FF]/20 rounded-2xl p-4 shadow-sm">
              <p className="text-xs font-bold text-[#4353FF] uppercase tracking-wide mb-3">Dimension 2 — Entité destinataire</p>
              <div className="space-y-1">
                {taxonomy.entite.map((e, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#4353FF]" />
                    <span className="text-xs text-[#191919]/80">{e}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Priorité */}
            <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-4 shadow-sm">
              <p className="text-xs font-bold text-[#191919] uppercase tracking-wide mb-3">Dimension 3 — Priorité</p>
              <div className="space-y-2">
                {taxonomy.priorite.map((p, i) => (
                  <div key={i} className={`flex items-center justify-between px-3 py-2 rounded-xl border ${p.color}`}>
                    <span className="text-xs font-bold">{p.level}</span>
                    <span className="text-xs font-mono font-bold">{p.sla}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Pipeline + KPIs + Note */}
          <div className="space-y-4">
            {/* Pipeline */}
            <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-5 shadow-sm">
              <h3 className="font-bold text-[#191919] mb-4 text-sm">Pipeline technique</h3>
              <div className="flex flex-wrap items-center gap-2">
                {pipeline.map((step, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-xs bg-[#191919]/5 text-[#191919] px-3 py-2 rounded-lg border border-[#191919]/10 font-medium">{step}</span>
                    {i < pipeline.length - 1 && <ArrowRight className="w-3 h-3 text-[#4353FF]" />}
                  </div>
                ))}
              </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-3 gap-3">
              {kpis.map((kpi, i) => (
                <div key={i} className="bg-[#FBFBFB] border border-[#4353FF]/20 rounded-2xl p-4 text-center shadow-sm">
                  <p className="text-xl font-bold text-[#4353FF]">{kpi.value}</p>
                  <p className="text-xs text-[#191919]/60 mt-1">{kpi.label}</p>
                </div>
              ))}
            </div>

            {/* Déroulé atelier */}
            <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-5 shadow-sm">
              <h3 className="font-bold text-[#191919] mb-4 text-sm">Déroulé de l&apos;atelier (4 × 15 min)</h3>
              <div className="space-y-3">
                {[
                  "Analyse du corpus existant — Identifier les catégories de réclamations, volumes, patterns",
                  "Construction de la taxonomie — 3 dimensions : Nature × Entité × Priorité",
                  "Analyse des risques du pipeline — Identifier le point de blocage principal",
                  "Maquettage du dashboard — Esquisser les 5 indicateurs clés à voir chaque matin",
                ].map((step, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-7 h-7 rounded-full gradient-mobiblanc flex items-center justify-center text-[#FBFBFB] font-bold text-xs shrink-0">{i + 1}</div>
                    <p className="text-xs text-[#191919]/80 pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Canvas Download */}
            <div className="bg-[#4353FF]/5 rounded-xl p-5 border border-[#4353FF]/20 flex items-center justify-between mt-4">
              <div>
                <h4 className="font-bold text-[#191919] text-sm">Canvas de l'Atelier</h4>
                <p className="text-xs text-[#191919]/70 mt-1">Support PDF pour la prise de notes collective.</p>
              </div>
              <a href="/canvas-atelier-fm6.pdf" download="Canvas_Atelier_FM6.pdf" className="flex items-center gap-2 bg-[#4353FF] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#4353FF]/90 transition-colors">
                <Download className="w-4 h-4" />
                Télécharger
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
