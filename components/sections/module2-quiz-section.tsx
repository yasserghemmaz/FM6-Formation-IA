"use client"
import { ModuleQuiz, Question } from "@/components/ui/module-quiz"

const questions: Question[] = [
  {
    question: "Selon la Loi 09-08, que faut-il faire avant d'utiliser les données d'un adhérent pour un modèle IA ?",
    options: [
      "Acheter une licence IA certifiée",
      "Demander un consentement explicite ou avoir une autorisation CNDP",
      "Héberger les données en Europe",
      "Aucune démarche n'est nécessaire si l'IA est locale"
    ],
    answer: 1,
    explanation: "Le traitement de données à caractère personnel (PII) nécessite toujours une base légale, souvent le consentement ou une autorisation préalable de la CNDP."
  },
  {
    question: "Qu'est-ce que le 'Privacy by Design' ?",
    options: [
      "Un design graphique minimaliste",
      "Cacher l'interface utilisateur aux employés",
      "Intégrer la protection des données dès la conception technique (ex: minimisation)",
      "Acheter un antivirus certifié"
    ],
    answer: 2,
    explanation: "C'est l'obligation de concevoir l'architecture IA pour qu'elle respecte la vie privée par défaut (ex: ne pas envoyer le nom de l'adhérent au LLM si seul son âge suffit)."
  },
  {
    question: "Pourquoi l'anonymisation est-elle critique avant d'envoyer un prompt à une API LLM ?",
    options: [
      "Pour que le LLM réponde plus vite",
      "Pour éviter une fuite de données personnelles (Data Leakage) chez le fournisseur tiers",
      "Pour réduire le coût des tokens",
      "Pour améliorer la qualité du français généré"
    ],
    answer: 1,
    explanation: "Les modèles tiers (OpenAI, Anthropic) peuvent conserver les données des requêtes. Il faut donc absolument masquer les CIN et identifiants avant l'envoi."
  }
]

export function Module2QuizSection() {
  return <ModuleQuiz moduleNumber={2} title="Quiz : CNDP & Gouvernance" questions={questions} />
}
