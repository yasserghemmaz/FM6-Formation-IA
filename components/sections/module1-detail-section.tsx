"use client"

import { motion } from "framer-motion"

import { ArbreIA } from "@/components/diagrams/arbre-ia"
import { CheckCircle2, AlertCircle, Lightbulb } from "lucide-react"

export function Module1DetailSection() {
  const topics = [
    {
      title: "Machine Learning vs IA Générative",
      desc: "Comprendre la différence fondamentale entre les systèmes d'apprentissage supervisé et les modèles génératifs",
      points: [
        "ML traditionnel : Classification, prédiction basée sur des données historiques",
        "GenAI : Génération de contenu nouveau (texte, images, code) sans données de sortie explicite",
        "Implication FM6 : NLP (ML) pour trier les réclamations, RAG (GenAI) pour générer réponses",
      ],
    },
    {
      title: "Deep Learning & Transformers",
      desc: "Les architectures qui alimentent ChatGPT, Claude et les LLM modernes",
      points: [
        "Transformers : Mécanisme d'attention permettant au modèle de comprendre les relations entre mots",
        "Entraînement : Millions/milliards de paramètres sur données web/textes",
        "FM6 context : Adaptation par fine-tuning ou RAG avec données métier (PAR, SGA, GCA)",
      ],
    },
    {
      title: "Tokens & Context Window",
      desc: "Les unités de base des LLM et leurs limites opérationnelles",
      points: [
        "Token = mot ou subword (ex: 'classification' = 2-3 tokens selon tokenizer)",
        "Context window : Taille max du contexte (Claude 3.5 Sonnet = 200k tokens)",
        "Implication FM6 : Pour un dossier adhérent complexe, contexte suffisant avec architecture RAG",
      ],
    },
    {
      title: "Prompt Engineering Basics",
      desc: "Comment structurer des instructions pour obtenir de meilleurs résultats",
      points: [
        "Few-shot prompting : Donner des exemples pour guider le modèle",
        "Chain-of-thought : Demander au modèle de 'réfléchir étape par étape'",
        "FM6 use case : Prompt pour classification de réclamations ('Catégorise cette plainte en: Cotisation, Remboursement, Service')",
      ],
    },
  ]

  const myths = [
    {
      myth: "Les LLM 'comprennent' vraiment le langage",
      reality: "Ils reconnaissent patterns statistiques. Pas de compréhension consciente.",
      mitigation: "Toujours vérifier outputs critiques (santé, finance, données personnelles)",
    },
    {
      myth: "Un LLM entraîné une fois = prêt à déployer",
      reality: "Nécessite fine-tuning, RAG, monitoring continu pour rester à jour",
      mitigation: "Plan de maintenance et de retrain (trimestriel pour métier changeant)",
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
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#191919] mb-3">
            Module 1 — Fondamentaux IA (Détail)
          </h2>
          <p className="text-xl text-[#191919]/70 max-w-2xl mx-auto">
            20 minutes : Les 4 concepts clés pour maîtriser la conversation IA
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Left: Topics */}
          <div className="space-y-6">
            {topics.map((topic, idx) => (
              <div key={idx} className="bg-white border border-[#191919]/10 rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-[#4353FF] mb-2">
                  {idx + 1}. {topic.title}
                </h3>
                <p className="text-[#191919]/70 text-sm mb-4">{topic.desc}</p>
                <ul className="space-y-2">
                  {topic.points.map((point, pidx) => (
                    <li key={pidx} className="flex gap-3 text-sm text-[#191919]">
                      <CheckCircle2 className="w-4 h-4 text-[#06D6A0] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Diagram */}
          <div className="flex items-center">
            <ArbreIA />
          </div>
        </div>

        {/* Myths & Realities */}
        <div className="bg-white border border-[#191919]/10 rounded-2xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-[#191919] mb-6 text-center">
            Mythes vs Réalité
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {myths.map((item, idx) => (
              <div key={idx} className="border-l-4 border-[#FF6B35] pl-6">
                <div className="flex items-start gap-3 mb-3">
                  <AlertCircle className="w-5 h-5 text-[#FF6B35] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#191919]">Mythe :</p>
                    <p className="text-[#191919]/70 text-sm">{item.myth}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 mb-3">
                  <Lightbulb className="w-5 h-5 text-[#4353FF] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#191919]">Réalité :</p>
                    <p className="text-[#191919]/70 text-sm">{item.reality}</p>
                  </div>
                </div>
                <div className="bg-[#4353FF]/10 rounded p-3 mt-3">
                  <p className="text-xs font-semibold text-[#4353FF] mb-1">Mitigation FM6 :</p>
                  <p className="text-sm text-[#191919]/70">{item.mitigation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Takeaways */}
        <div className="bg-gradient-to-r from-[#4353FF]/10 to-[#00B4D8]/10 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-[#191919] mb-4">À retenir</h3>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-[#4353FF] text-white flex items-center justify-center text-sm font-bold shrink-0">
                1
              </span>
              <span className="text-[#191919]">
                <strong>GenAI ≠ Intelligence</strong> : Ce sont des statisticiens sophistiqués, pas des penseurs
              </span>
            </li>
            <li className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-[#4353FF] text-white flex items-center justify-center text-sm font-bold shrink-0">
                2
              </span>
              <span className="text-[#191919]">
                <strong>Context is King</strong> : Un bon prompt (RAG + instructions claires) &gt; modèle puissant
              </span>
            </li>
            <li className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-[#4353FF] text-white flex items-center justify-center text-sm font-bold shrink-0">
                3
              </span>
              <span className="text-[#191919]">
                <strong>Human-in-the-Loop obligatoire</strong> : Aucune IA n'est sûre en production sans supervision humaine
              </span>
            </li>
          </ul>
        </div>
      </motion.div>
    </section>
  )
}
