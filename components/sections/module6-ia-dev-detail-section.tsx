"use client"

import { motion } from "framer-motion"

import { CheckCircle2, FileEdit, Zap, Brain } from "lucide-react"

export function Module6IaDevDetailSection() {
  const promptTemplate = {
    name: "Framework de Prompt pour la DSI",
    structure: [
      {
        section: "1. Rôle & Contexte",
        content: "Agis comme un architecte SI expert. Contexte : Projet de refonte du Portail Adhérents FM6 avec des contraintes de haute disponibilité."
      },
      {
        section: "2. Tâche Précise",
        content: "Rédige la section 'Exigences Techniques' d'un cahier des charges."
      },
      {
        section: "3. Format de Sortie & Contraintes",
        content: "Format : Bullet points, ton professionnel. Contrainte : N'inclus aucune donnée personnelle ou nom de serveur."
      }
    ]
  }

  const useCases = [
    {
      title: "Rédaction de Cahier des Charges",
      desc: "Générer la trame d'un document fonctionnel ou technique à partir de notes en vrac.",
      benefit: "Gain de temps massif (heures → minutes)"
    },
    {
      title: "Synthèse de Documentation",
      desc: "Résumer un long PDF de spécifications externes ou un document légal.",
      benefit: "Extraction rapide de l'essentiel"
    },
    {
      title: "Génération de Requêtes SQL (Génériques)",
      desc: "Créer des requêtes d'analyse sans partager les schémas réels de la base.",
      benefit: "Autonomie pour les équipes non-Dba"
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
            Module 6 — Part A (25 min) | Prompting Quotidien DSI
          </div>
          <h2 className="text-4xl font-bold text-[#191919] mb-4">
            Maîtriser l&apos;Art du <span className="text-[#4353FF]">Prompt DSI</span>
          </h2>
          <p className="text-xl text-[#191919]/70 max-w-2xl">
            L&apos;efficacité d&apos;un LLM dépend entièrement de la qualité des instructions qu&apos;on lui fournit.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Framework */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-[#191919]/5 shadow-lg">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-[#191919]/10">
              <div className="w-12 h-12 bg-[#4353FF]/10 rounded-2xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-[#4353FF]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#191919]">{promptTemplate.name}</h3>
                <p className="text-[#191919]/60 text-sm">La structure gagnante (Contexte + Tâche + Format)</p>
              </div>
            </div>

            <div className="space-y-6">
              {promptTemplate.structure.map((item, idx) => (
                <div key={idx} className="relative pl-6 border-l-2 border-[#4353FF]/30">
                  <div className="absolute w-3 h-3 bg-[#4353FF] rounded-full -left-[7px] top-1.5" />
                  <h4 className="font-bold text-[#191919] text-lg mb-2">{item.section}</h4>
                  <div className="bg-[#FBFBFB] p-4 rounded-xl border border-[#191919]/5 text-sm text-[#191919]/80 font-mono">
                    {item.content}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 bg-[#EF5A00]/10 p-4 rounded-xl border border-[#EF5A00]/20 flex items-start gap-3">
              <span className="text-xl">💡</span>
              <p className="text-sm text-[#191919]/80 font-medium">
                <strong className="text-[#EF5A00]">Règle d&apos;Or :</strong> Ne copiez-collez jamais de données réelles d&apos;adhérents ou de logs bruts contenant des IP/Mots de passe.
              </p>
            </div>
          </div>

          {/* Right: Cas d'usage */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-[#191919] mb-6 flex items-center gap-2">
              <FileEdit className="w-6 h-6 text-[#4353FF]" />
              Cas d&apos;Usage Prioritaires
            </h3>
            
            {useCases.map((uc, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-[#191919]/10 shadow-sm transition-all hover:border-[#4353FF]/30 hover:shadow-md">
                <h4 className="text-lg font-bold text-[#191919] mb-2">{uc.title}</h4>
                <p className="text-[#191919]/60 text-sm mb-4">{uc.desc}</p>
                <div className="flex items-center gap-2 text-sm font-medium text-[#00875A]">
                  <Zap className="w-4 h-4" />
                  Bénéfice : {uc.benefit}
                </div>
              </div>
            ))}

            <div className="bg-[#191919] rounded-2xl p-6 text-white mt-8">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <CheckCircle2 className="text-[#00875A]" /> À retenir
              </h4>
              <ul className="space-y-3 text-sm text-white/80">
                <li>• Soyez spécifiques : l&apos;IA ne devine pas le contexte FM6.</li>
                <li>• Procédez par itérations (demandez d&apos;ajuster le ton ou la longueur).</li>
                <li>• Demandez toujours à l&apos;IA de "penser étape par étape" pour l&apos;analyse.</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
