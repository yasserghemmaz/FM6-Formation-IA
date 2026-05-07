"use client"

import { motion } from "framer-motion"

import { ShieldAlert, AlertTriangle, EyeOff, Lock, Network, ShieldCheck } from "lucide-react"

export function Module6PartCRisksSection() {
  const risks = [
    {
      name: "Data Leakage (Fuite de Données)",
      severity: "Critique",
      likelihood: "Très Élevée",
      impact: "Les données adhérents envoyées à Gemini/Claude (Cloud public) peuvent être utilisées pour ré-entraîner les modèles de Google/Anthropic.",
      mitigation: [
        "Ne JAMAIS coller de noms, CIN, ou dossiers médicaux dans un LLM public.",
        "Utiliser des données factices pour la génération de requêtes.",
        "Passer par OpenClaude en local pour les données sensibles."
      ],
      icon: EyeOff
    },
    {
      name: "Shadow AI",
      severity: "Haute",
      likelihood: "Élevée",
      impact: "Les collaborateurs utilisent leurs comptes ChatGPT personnels pour travailler, sans contrôle DSI, créant une zone de risque invisible.",
      mitigation: [
        "Fournir un accès sécurisé (OpenClaude / API Enterprise) pour éviter le contournement.",
        "Sensibiliser les équipes aux risques de l'utilisation personnelle.",
        "Auditer les flux réseau vers les services d'IA publics."
      ],
      icon: AlertTriangle
    },
    {
      name: "Violation Loi 09-08 (CNDP)",
      severity: "Critique",
      likelihood: "Modérée",
      impact: "Transfert illégal de données personnelles hors du territoire national (Maroc) vers des serveurs cloud étrangers sans autorisation expresse.",
      mitigation: [
        "Anonymisation stricte avant tout traitement externe.",
        "Garder le traitement des données brutes en On-Premise.",
        "Valider chaque nouveau cas d'usage IA avec le DPO interne."
      ],
      icon: Lock
    },
    {
      name: "Hallucinations Techniques",
      severity: "Moyenne",
      likelihood: "Élevée",
      impact: "L'IA invente une documentation technique, des commandes serveur inexistantes, ou des étapes de résolution erronées.",
      mitigation: [
        "Toujours vérifier et tester les procédures générées.",
        "Fournir le contexte technique réel dans le prompt (sans données privées).",
        "Ne jamais exécuter un script généré sans relecture critique."
      ],
      icon: Network
    }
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EF5A00]/10 text-[#EF5A00] text-sm font-semibold mb-4">
            Module 6 — Part C (20 min) | Risques & CNDP
          </div>
          <h2 className="text-4xl font-bold text-[#191919] mb-4">
            Protéger la <span className="text-[#EF5A00]">Donnée FM6</span>
          </h2>
          <p className="text-xl text-[#191919]/70 max-w-2xl">
            L&apos;IA est puissante, mais elle expose la fondation à de nouveaux risques réglementaires et sécuritaires (Loi 09-08).
          </p>
        </div>

        {/* Risks Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          {risks.map((risk, idx) => {
            const Icon = risk.icon
            return (
              <div key={idx} className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-[#191919]/5 shadow-sm flex flex-col h-full hover:border-[#EF5A00]/30 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EF5A00]/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#EF5A00]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#191919] text-lg">{risk.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-[#191919]/5 text-[#191919]/60 px-2 py-0.5 rounded">
                          Sévérité: {risk.severity}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-[#191919]/5 text-[#191919]/60 px-2 py-0.5 rounded">
                          Proba: {risk.likelihood}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1">
                  <p className="text-sm text-[#191919]/70 mb-4 bg-[#FBFBFB] p-3 rounded-xl border border-[#191919]/5">
                    <strong>Impact :</strong> {risk.impact}
                  </p>
                  
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-[#00875A] uppercase">Mitigation :</p>
                    <ul className="space-y-2">
                      {risk.mitigation.map((item, midx) => (
                        <li key={midx} className="flex items-start gap-2 text-sm text-[#191919]/80">
                          <ShieldCheck className="w-4 h-4 text-[#00875A] shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
