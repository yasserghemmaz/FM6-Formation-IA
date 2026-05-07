"use client"
import { ModuleQuiz, Question } from "@/components/ui/module-quiz"

const questions: Question[] = [
  {
    question: "Quelle est la particularité d'une architecture RAG (Retrieval-Augmented Generation) ?",
    options: [
      "Elle ré-entraîne le modèle LLM tous les jours",
      "Elle interroge une base documentaire locale avant de demander au LLM de formuler la réponse",
      "Elle fonctionne sans aucun LLM",
      "Elle traduit automatiquement la Darija"
    ],
    answer: 1,
    explanation: "Le RAG permet de donner au LLM le contexte exact (issu de la base FM6) pour qu'il réponde sans 'halluciner', sans avoir besoin de le ré-entraîner."
  },
  {
    question: "Dans le pipeline IDP (Vision), que se passe-t-il si la confiance OCR est trop faible ?",
    options: [
      "Le document est supprimé",
      "Une interface 'Human-in-the-loop' demande à un agent de valider manuellement",
      "L'IA invente la donnée manquante",
      "Le SI plante"
    ],
    answer: 1,
    explanation: "C'est le principe du HITL (Human-In-The-Loop). Si l'IA n'est pas sûre à (ex) 85%, elle escalade vers un humain pour éviter d'injecter des erreurs dans le SGA."
  },
  {
    question: "Quel est le SI cœur de cible pour l'intégration de la majorité des cas d'usage à la FM6 ?",
    options: [
      "Le système RH interne",
      "Le SGA (Système de Gestion des Adhérents)",
      "Le site vitrine public",
      "Le système de pointage"
    ],
    answer: 1,
    explanation: "Le SGA concentre la majorité de la valeur métier : c'est là que les dossiers de retraite, réclamations et remboursements sont gérés."
  }
]

export function Module3QuizSection() {
  return <ModuleQuiz moduleNumber={3} title="Quiz : Architecture SI & IA" questions={questions} />
}
