"use client"

import { motion } from "framer-motion"

import { CheckCircle2, Clock, Rocket, Flag } from "lucide-react"

const phases = [
  {
    id: "J0–30",
    label: "Quick Wins",
    sublabel: "Gouvernance & Fondations",
    color: "[#EF5A00]",
    bg: "bg-[#EF5A00]/10",
    border: "border-[#EF5A00]/30",
    icon: Clock,
    actions: [
      "Constitution du Comité de Gouvernance IA (DSI · Juridique · DPO · Métier)",
      "Rédaction de la Charte IA FM6 — première version",
      "Lancement annotation corpus réclamations (objectif : 1 000 exemples)",
      "Préparation du dossier d'audit CNDP pour un POC isolé",
      "Choix de l'infrastructure de test (Cloud souverain / On-premise)",
      "Sélection d'un échantillon limité du référentiel FM6 pour le RAG",
    ],
  },
  {
    id: "J30–60",
    label: "Prototypes",
    sublabel: "Premiers systèmes IA",
    color: "[#4353FF]",
    bg: "bg-[#4353FF]/10",
    border: "border-[#4353FF]/30",
    icon: Rocket,
    actions: [
      "POC NLP Classification sur corpus anonymisé (environnement cloisonné)",
      "Indexation RAG de l'échantillon documentaire dans l'environnement de test",
      "Tests internes DSI du chatbot (validation des citations et sources)",
      "Évaluation des temps de réponse et de la qualité des outputs",
    ],
  },
  {
    id: "J60–90",
    label: "Validation",
    sublabel: "Bilan du POC & Décisions",
    color: "[#00875A]",
    bg: "bg-green-50",
    border: "border-green-200",
    icon: Flag,
    actions: [
      "Bilan de clôture du POC (précision IA vs objectifs fixés)",
      "Démonstration des prototypes opérationnels au COMEX",
      "Go/No-Go pour l'intégration officielle au SI FM6 (SGA/GCA)",
      "Lancement de la phase pilote contrôlée sur 1 EAR volontaire",
    ],
  },
]

const recap = [
  { module: "M1", title: "Fondamentaux", output: "Langage commun DSI + grille d'évaluation" },
  { module: "M2", title: "CNDP", output: "Checklist 32 pts + structure Charte IA FM6" },
  { module: "M3", title: "Architecture SI", output: "Carte points d'injection + patterns d'intégration" },
  { module: "M4", title: "Atelier NLP", output: "Taxonomie réclamations + pipeline co-conçu" },
  { module: "M5", title: "Atelier RAG", output: "Architecture RAG + choix de stack documentés" },
  { module: "M6", title: "IA Dev", output: "Framework prompt engineering + workflow sécurisé" },
]

export function RoadmapSection() {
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
        <div className="text-center mb-10">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#191919] mb-3">
            Roadmap 90 Jours &amp; Synthèse
          </h2>
          <p className="text-xl text-[#191919]/70 max-w-2xl mx-auto">
            De cette journée de formation aux premiers systèmes IA en production
          </p>
        </div>

        {/* Roadmap */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {phases.map((phase) => (
            <div key={phase.id} className={`bg-[#FBFBFB] border ${phase.border} rounded-2xl p-5 shadow-sm`}>
              <div className={`inline-flex items-center gap-2 ${phase.bg} rounded-xl px-3 py-2 mb-4`}>
                <phase.icon className={`w-4 h-4 text-${phase.color}`} />
                <span className={`font-bold text-${phase.color} text-sm`}>{phase.id} — {phase.label}</span>
              </div>
              <p className={`text-xs text-${phase.color} font-medium mb-3 uppercase tracking-wide`}>{phase.sublabel}</p>
              <div className="space-y-2">
                {phase.actions.map((action, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className={`w-3.5 h-3.5 text-${phase.color} shrink-0 mt-0.5`} />
                    <span className="text-xs text-[#191919]/80">{action}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Recap */}
        <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 shadow-sm">
          <h3 className="font-bold text-[#191919] mb-4">Ce que vous repartez avec aujourd&apos;hui</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {recap.map((r, i) => (
              <div key={i} className="flex items-start gap-3 bg-[#4353FF]/5 rounded-xl p-3">
                <span className="text-xs font-bold text-[#FBFBFB] bg-[#4353FF] rounded-lg px-2 py-1 shrink-0">{r.module}</span>
                <div>
                  <p className="text-xs font-bold text-[#191919]">{r.title}</p>
                  <p className="text-xs text-[#191919]/60 mt-0.5">{r.output}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
