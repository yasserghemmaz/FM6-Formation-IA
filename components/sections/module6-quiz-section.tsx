"use client"
import { ModuleQuiz, Question } from "@/components/ui/module-quiz"

const questions: Question[] = [
  {
    question: "Quel est l'avantage principal d'utiliser une solution comme OpenClaude ou OpenWebUI en interne ?",
    options: [
      "C'est plus rapide que ChatGPT",
      "Cela génère de meilleures réponses",
      "Cela encapsule l'IA dans une interface contrôlée, auditable et sans utilisation des données pour l'entraînement",
      "C'est totalement gratuit"
    ],
    answer: 2,
    explanation: "L'outil permet à la DSI d'offrir la puissance d'un LLM tout en gardant une traçabilité totale et en bloquant l'apprentissage par le fournisseur tiers."
  },
  {
    question: "Dans un contexte de Shadow AI, que se passe-t-il si un agent copie un dossier médical dans un ChatGPT public ?",
    options: [
      "Le dossier est supprimé de ChatGPT après 24h",
      "Il y a un risque de 'Data Leakage' : ces données peuvent ressortir dans les réponses données à d'autres utilisateurs",
      "ChatGPT refuse de répondre",
      "Rien, c'est autorisé"
    ],
    answer: 1,
    explanation: "C'est le risque #1. Les LLM grand public utilisent par défaut vos conversations pour s'améliorer, ce qui viole la confidentialité (Loi 09-08)."
  },
  {
    question: "Quelle est la bonne pratique pour demander à un LLM de synthétiser un ticket d'incident contenant des IPs et des noms ?",
    options: [
      "Lui envoyer tel quel",
      "Masquer ou remplacer (Anonymisation) les IPs, mots de passe et noms avant l'envoi",
      "Lui demander gentiment de ne pas lire les données sensibles",
      "Traduire le ticket en anglais"
    ],
    answer: 1,
    explanation: "La seule garantie technique est l'anonymisation préalable (Masking) du texte avant même qu'il ne quitte le réseau de la FM6."
  }
]

export function Module6QuizSection() {
  return <ModuleQuiz moduleNumber={6} title="Quiz : IA Dev & Productivité DSI" questions={questions} />
}
