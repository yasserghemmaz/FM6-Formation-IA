"use client"

import { motion } from "framer-motion"

import { BookOpen, ArrowRight, Play, Database, Cpu, Globe, AlertTriangle, Download, WifiOff } from "lucide-react"

const indexPipeline = ["Documents FM6", "Chunking", "Embeddings", "Base vectorielle"]
const queryPipeline = ["Question agent", "Embedding requête", "Recherche sémantique", "Prompt enrichi", "Réponse LLM + source"]

const stackChoices = [
  { brique: "Embedding", optionA: "Ada-002 (Azure OpenAI)", optionB: "e5-multilingual (open source)", icon: Cpu },
  { brique: "Base vectorielle", optionA: "Azure AI Search", optionB: "Qdrant (on-premise)", icon: Database },
  { brique: "LLM", optionA: "GPT-4o (Azure)", optionB: "Mistral Large", icon: Globe },
]

const kpis = [
  { value: "> 80%", label: "Résolution 1ère intention" },
  { value: "−40%", label: "Appels inter-agences" },
  { value: "> 4/5", label: "Satisfaction agent" },
]

const demoQuestions = [
  { q: "Documents à fournir pour remboursement de lunettes ?", type: "Dans corpus", color: "bg-green-50 border-green-200" },
  { q: "Procédure en cas de perte de justificatif hospitalisation ?", type: "Dans corpus", color: "bg-green-50 border-green-200" },
  { q: "Procédure pour voyages à l'étranger des adhérents ?", type: "Hors corpus", color: "bg-red-50 border-red-200" },
  { q: "ما هي مدة معالجة طلب الاسترداد ؟", type: "Test multilingue", color: "bg-yellow-50 border-yellow-200" },
]

export function Module5RagDetailSection() {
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
              Module 5 — 1h15 — 13h40 à 14h55
            </span>
            <span className="border border-[#191919]/20 text-[#191919]/60 px-3 py-1.5 pill text-xs">Co-conception + Démo</span>
          </div>
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-12 rounded-2xl gradient-mobiblanc flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-[#FBFBFB]" />
            </div>
            <div>
              <span className="text-xs bg-[#4353FF]/10 text-[#4353FF] px-2 py-0.5 rounded-full">Atelier B</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#191919]">RAG : Moteur de Connaissance FM6</h2>
            </div>
          </div>
          <p className="text-lg text-[#191919]/70">Co-conception + Démonstration live NotebookLM sur le référentiel FM6</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left */}
          <div className="space-y-4">
            {/* Pipelines */}
            <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-5 shadow-sm">
              <h3 className="font-bold text-[#191919] mb-4 text-sm">Pipelines RAG</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-[#191919]/50 mb-2 uppercase tracking-wide">Indexation (one-shot)</p>
                  <div className="flex flex-wrap items-center gap-2">
                    {indexPipeline.map((s, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <span className="text-xs bg-[#4353FF]/10 text-[#4353FF] px-2 py-1.5 rounded-lg font-medium">{s}</span>
                        {i < indexPipeline.length - 1 && <ArrowRight className="w-3 h-3 text-[#4353FF]" />}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-[#191919]/50 mb-2 uppercase tracking-wide">Interrogation (temps réel)</p>
                  <div className="flex flex-wrap items-center gap-2">
                    {queryPipeline.map((s, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <span className="text-xs bg-[#191919]/5 text-[#191919] px-2 py-1.5 rounded-lg border border-[#191919]/10 font-medium">{s}</span>
                        {i < queryPipeline.length - 1 && <ArrowRight className="w-3 h-3 text-[#4353FF]" />}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Stack choices */}
            <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-5 shadow-sm">
              <h3 className="font-bold text-[#191919] mb-4 text-sm">Choix de stack — FM6</h3>
              <div className="space-y-3">
                {stackChoices.map(({ brique, optionA, optionB, icon: Icon }, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-[#4353FF]/10 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#4353FF]" />
                    </div>
                    <span className="text-xs font-bold text-[#191919] w-24 shrink-0">{brique}</span>
                    <div className="flex gap-2 flex-wrap">
                      <span className="text-xs bg-[#4353FF]/10 text-[#4353FF] px-2 py-1 rounded-lg">☁ {optionA}</span>
                      <span className="text-xs bg-[#191919]/5 text-[#191919]/70 px-2 py-1 rounded-lg">🏠 {optionB}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 bg-[#EF5A00]/5 rounded-xl p-3 border border-[#EF5A00]/20">
                <p className="text-xs text-[#EF5A00] font-medium">Recommandation FM6 (Loi 09-08)</p>
                <p className="text-xs text-[#191919]/60 mt-0.5">Données adhérents on-premise + inférence Azure chiffrée = hybride souverain</p>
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
          </div>

          {/* Right — Demo NotebookLM */}
          <div className="space-y-4">
            <div className="bg-[#4353FF]/5 border border-[#4353FF]/20 rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#4353FF] flex items-center justify-center">
                  <Play className="w-5 h-5 text-[#FBFBFB]" />
                </div>
                <div>
                  <p className="font-bold text-[#191919]">Démonstration live — NotebookLM</p>
                  <p className="text-xs text-[#191919]/60">notebooklm.google.com · 3 documents FM6 pré-chargés</p>
                </div>
              </div>

              <h4 className="text-sm font-bold text-[#191919] mb-3">Questions de démonstration</h4>
              <div className="space-y-2">
                {demoQuestions.map((dq, i) => (
                  <div key={i} className={`rounded-xl border px-4 py-3 ${dq.color}`}>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs text-[#191919] font-medium flex-1">{dq.q}</p>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white/60 text-[#191919]/60 shrink-0">{dq.type}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 bg-white/60 rounded-xl p-3">
                <p className="text-xs font-bold text-[#191919] mb-1">Messages clés à observer :</p>
                <div className="space-y-1">
                  {[
                    "La source est toujours citée → traçabilité",
                    "Hors corpus → 'Je ne trouve pas' (0 hallucination)",
                    "Multilingue → limites à traiter avec corpus arabe",
                  ].map((msg, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <span className="text-[#4353FF] text-xs mt-0.5">→</span>
                      <span className="text-xs text-[#191919]/70">{msg}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Canvas */}
            <div className="grid grid-cols-1 gap-3">
              <a href="/canvas-atelier-fm6.pdf" download="Canvas_Atelier_FM6.pdf" className="bg-[#4353FF]/5 rounded-xl p-4 border border-[#4353FF]/20 flex flex-col justify-center items-center text-center group cursor-pointer hover:bg-[#4353FF]/10 transition-colors">
                <Download className="w-5 h-5 text-[#4353FF] mb-2" />
                <span className="font-bold text-[#191919] text-xs">Canvas Atelier</span>
                <span className="text-[10px] text-[#191919]/60">Format PDF</span>
              </a>
            </div>

            {/* Déroulé */}
            <div className="bg-white/80 backdrop-blur-md border border-[#191919]/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-5 shadow-sm">
              <h3 className="font-bold text-[#191919] mb-4 text-sm">Déroulé de l&apos;atelier</h3>
              <div className="space-y-3">
                {[
                  "Inventaire du corpus documentaire FM6 — sources, formats, fréquence MAJ",
                  "Stratégie de chunking — granularité par type de document",
                  "Choix de la stack technique — cloud vs on-premise vs hybride (CNDP)",
                  "Interface utilisateur — chatbot agents avec citations sources obligatoires",
                ].map((s, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-7 h-7 rounded-full gradient-mobiblanc flex items-center justify-center text-[#FBFBFB] font-bold text-xs shrink-0">{i + 1}</div>
                    <p className="text-xs text-[#191919]/80 pt-1">{s}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
