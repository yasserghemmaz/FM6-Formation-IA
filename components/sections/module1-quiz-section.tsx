"use client"
import { ModuleQuiz, Question } from "@/components/ui/module-quiz"

const questions: Question[] = [
  {
    question: "Quelle est la principale différence entre le Machine Learning (ML) et l'IA Générative (GenAI) ?",
    options: [
      "Le ML génère du contenu, la GenAI classifie des données",
      "Le ML classifie/prédit (ex: tri), la GenAI crée de la nouveauté (ex: texte)",
      "La GenAI est toujours plus précise que le ML",
      "Il n'y a aucune différence, ce sont deux termes marketing"
    ],
    answer: 1,
    explanation: "Le ML traditionnel excelle dans la prédiction et la classification basée sur l'historique, tandis que la GenAI (comme GPT) génère du nouveau contenu inédit."
  },
  {
    question: "Que représente la 'Context Window' (Fenêtre de contexte) pour un LLM ?",
    options: [
      "Le temps de réponse maximum du modèle",
      "La taille de l'écran sur laquelle s'affiche la réponse",
      "La limite de mémoire à court terme (taille max du prompt + réponse)",
      "Le nombre de paramètres du modèle"
    ],
    answer: 2,
    explanation: "C'est la capacité maximale de tokens que le modèle peut traiter en une seule fois (comme la mémoire à court terme). Au-delà, il oublie le début de la conversation."
  },
  {
    question: "Quel est le mythe le plus dangereux concernant les LLM ?",
    options: [
      "Ils sont lents à répondre",
      "Ils comprennent réellement le sens du langage et sont conscients",
      "Ils nécessitent une connexion internet",
      "Ils ne peuvent pas écrire de code"
    ],
    answer: 1,
    explanation: "Les LLM ne 'comprennent' pas : ce sont des moteurs statistiques qui prédisent le prochain mot. Il est crucial de toujours garder un humain dans la boucle (Human-in-the-loop)."
  }
]

export function Module1QuizSection() {
  return <ModuleQuiz moduleNumber={1} title="Quiz : Fondamentaux & État de l'Art" questions={questions} />
}
