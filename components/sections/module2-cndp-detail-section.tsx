"use client"

import { motion } from "framer-motion"

import { CycleConformiteCNDP } from "@/components/diagrams/cycle-conformite-cndp"
import { CheckCircle2, AlertTriangle, Shield } from "lucide-react"

export function Module2CndpDetailSection() {
  const pillars = [
    {
      title: "Loi 09-08 : Protection des Données",
      icon: Shield,
      focus: [
        "Consentement explicite pour tout traitement de données personnelles",
        "Droit à l'oubli : suppression des données sur demande",
        "FM6 impact : 562 460 adhérents = 562 460 dossiers sensibles"
      ],
    },
    {
      title: "Privacy by Design",
      icon: AlertTriangle,
      focus: [
        "Chiffrement des données en transit et au repos",
        "Anonymisation/pseudonymisation pour certains traitements",
        "Audit trails : logs de tous les accès aux données sensibles"
      ],
    },
    {
      title: "Gouvernance & Audit",
      icon: CheckCircle2,
      focus: [
        "DPA (Data Protection Authority) : point de contact légal",
        "AIPD (AI Impact Assessment) avant déploiement",
        "Monitoring continu et rapports d'incident"
      ],
    },
  ]

  const checks = [
    "Consentement documenté pour utilisation IA",
    "Évaluation d'impact CNDP complétée",
    "Chiffrement de bout en bout des données",
    "Plan de réponse aux incidents de sécurité",
    "Documentation de conformité accessible",
    "Audit interne/externe programmé"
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
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#191919] mb-3">
            Module 2 — CNDP & Conformité
          </h2>
          <p className="text-xl text-[#191919]/70 max-w-2xl mx-auto">
            40 min : Les 3 piliers de la conformité IA au Maroc
          </p>
        </div>

        {/* Diagram */}
        <div className="bg-white rounded-2xl p-8 mb-12 border border-[#191919]/10">
          <CycleConformiteCNDP />
        </div>

        {/* 3 Pillars */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <div key={idx} className="bg-white border border-[#191919]/10 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="w-6 h-6 text-[#FF6B35]" />
                  <h3 className="text-lg font-bold text-[#191919]">{pillar.title}</h3>
                </div>
                <ul className="space-y-3">
                  {pillar.focus.map((item, pidx) => (
                    <li key={pidx} className="flex gap-3 text-sm text-[#191919]">
                      <CheckCircle2 className="w-4 h-4 text-[#06D6A0] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Pre-Deployment Checklist */}
        <div className="bg-gradient-to-r from-[#FF6B35]/10 to-[#FFB703]/10 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-[#191919] mb-6">
            Checklist CNDP avant déploiement
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {checks.map((check, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded border-2 border-[#FF6B35] flex items-center justify-center shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-[#FF6B35] rounded-sm" />
                </div>
                <span className="text-[#191919]">{check}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-[#191919]/60 mt-6 italic">
            ✓ Tous les points doivent être cochés avant production. Non-conformité = risque légal.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
