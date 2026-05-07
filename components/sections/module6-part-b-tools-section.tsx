"use client"

import { motion } from "framer-motion"

import { Bot, Terminal, ShieldCheck, Globe, Usb } from "lucide-react"

export function Module6PartBToolsSection() {
  const tools = [
    {
      name: "Google Gemini",
      maker: "Google",
      strength: "Intégration écosystème, rapidité d'exécution",
      best: "Recherche d'informations générales, rédaction rapide d'emails",
      risk: "Utilisation dans le cloud public",
      icon: Globe,
      context: "Accès Web (gratuit/pro)",
    },
    {
      name: "Anthropic Claude",
      maker: "Anthropic",
      strength: "Excellente plume, capacité d'analyse de très gros documents",
      best: "Synthèse de PDFs longs (Cahiers des charges, architecture)",
      risk: "Utilisation dans le cloud public",
      icon: Bot,
      context: "Accès Web (gratuit/pro)",
    },
    {
      name: "OpenClaude",
      maker: "Open Source / Communauté",
      strength: "Exécution locale / Portable, aucun historique stocké en ligne",
      best: "Tâches sensibles nécessitant confidentialité totale (Respect CNDP)",
      risk: "Interface moins riche, setup technique requis",
      icon: Usb,
      context: "Exécutable depuis une clé USB",
    },
  ]

  const useCases = [
    {
      scenario: "Synthétiser un appel d'offres de 150 pages",
      tool: "Claude",
      prompt: "Lis ce document et résume les 5 exigences techniques principales concernant l'hébergement web.",
      time: "2 min",
    },
    {
      scenario: "Traiter des données pseudo-anonymisées internes",
      tool: "OpenClaude",
      prompt: "Voici un export de logs systèmes (sans IP). Identifie la source du ralentissement.",
      time: "3 min",
    },
  ]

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
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4353FF]/10 text-[#4353FF] text-sm font-semibold mb-4">
            Module 6 — Part B (20 min) | 3 Outils DSI
          </div>
          <h2 className="text-4xl font-bold text-[#191919] mb-4">
            Choisir le <span className="text-[#4353FF]">Bon Outil</span>
          </h2>
          <p className="text-xl text-[#191919]/70 max-w-2xl">
            Des LLM grand public pour la rapidité, aux interfaces portables comme OpenClaude pour la sécurité.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Tools Deep Dive */}
          <div className="lg:col-span-8 space-y-6">
            {tools.map((tool, idx) => {
              const Icon = tool.icon
              return (
                <div key={idx} className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-[#191919]/5 shadow-sm flex flex-col sm:flex-row gap-6 items-start transition-all hover:shadow-md">
                  <div className="w-16 h-16 bg-[#4353FF]/5 rounded-2xl border border-[#4353FF]/10 flex items-center justify-center shrink-0">
                    <Icon className="w-8 h-8 text-[#4353FF]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-[#191919]">{tool.name}</h3>
                      <span className="text-xs font-medium bg-[#191919]/5 text-[#191919]/60 px-2 py-1 rounded-md">
                        {tool.maker}
                      </span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4 mt-4">
                      <div>
                        <p className="text-xs text-[#191919]/50 font-bold uppercase mb-1">✓ Point Fort</p>
                        <p className="text-sm text-[#191919]/80">{tool.strength}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#00875A] font-bold uppercase mb-1">🎯 Cas idéal</p>
                        <p className="text-sm text-[#191919]/80">{tool.best}</p>
                      </div>
                      <div className="sm:col-span-2 mt-2 pt-4 border-t border-[#191919]/5">
                        <p className="text-xs text-[#EF5A00] font-bold uppercase mb-1">⚠ Attention</p>
                        <p className="text-sm text-[#191919]/80">{tool.risk} — {tool.context}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right Column - OpenClaude Focus & Use Cases */}
          <div className="lg:col-span-4 space-y-6">
            {/* OpenClaude Highlight */}
            <div className="bg-[#191919] rounded-3xl p-8 border border-[#191919]/10 shadow-lg text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#EF5A00]/20 rounded-bl-full -mr-8 -mt-8" />
              <ShieldCheck className="w-8 h-8 text-[#EF5A00] mb-4 relative z-10" />
              <h3 className="text-xl font-bold mb-2 relative z-10">Pourquoi OpenClaude ?</h3>
              <p className="text-white/70 text-sm mb-4 relative z-10 leading-relaxed">
                Il s&apos;agit d&apos;une approche portable (tournant depuis une simple clé USB sans GPU) qui permet d&apos;interroger des LLMs sans laisser de traces locales ou dans le cloud, idéal pour éviter le Shadow AI.
              </p>
            </div>

            {/* Use Cases */}
            <div className="bg-[#FBFBFB] rounded-2xl p-6 border border-[#191919]/10 shadow-sm">
              <h4 className="font-bold text-[#191919] mb-4 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-[#4353FF]" />
                Exemples FM6
              </h4>
              <div className="space-y-4">
                {useCases.map((uc, idx) => (
                  <div key={idx} className="space-y-2 pb-4 border-b border-[#191919]/10 last:border-0 last:pb-0">
                    <div className="flex justify-between items-start gap-2">
                      <p className="text-sm font-bold text-[#191919]">{uc.scenario}</p>
                      <span className="text-xs bg-[#4353FF]/10 text-[#4353FF] px-2 py-0.5 rounded-full shrink-0">
                        {uc.tool}
                      </span>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-[#191919]/5 text-xs text-[#191919]/70 italic">
                      &quot;{uc.prompt}&quot;
                    </div>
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
