"use client"
import { ModuleQuiz, Question } from "@/components/ui/module-quiz"

const questions: Question[] = [
  {
    question: "Dans le RAG, à quoi sert l'étape de 'Chunking' ?",
    options: [
      "À supprimer les documents obsolètes",
      "À découper les longs manuels FM6 en petits paragraphes pour faciliter la recherche",
      "À traduire le document",
      "À chiffrer le document"
    ],
    answer: 1,
    explanation: "On ne peut pas envoyer un manuel de 200 pages au LLM. Le chunking le découpe en petits morceaux (chunks) qui seront cherchés individuellement."
  },
  {
    question: "Qu'est-ce qu'un Embedding ?",
    options: [
      "Une traduction en anglais",
      "Un mot de passe pour la base de données",
      "Une représentation vectorielle (mathématique) du sens d'un texte",
      "Une interface graphique"
    ],
    answer: 2,
    explanation: "Les embeddings transforment les mots en coordonnées mathématiques. Si deux phrases ont un sens proche, leurs vecteurs seront proches dans la base vectorielle."
  },
  {
    question: "Dans l'architecture souveraine recommandée pour la FM6, où sont stockées les données ?",
    options: [
      "Exclusivement sur le cloud public (ex: ChatGPT)",
      "Sur des serveurs aux États-Unis",
      "Dans une base vectorielle On-Premise, avec inférence LLM isolée et chiffrée (Hybride)",
      "Sur les postes de travail des agents"
    ],
    answer: 2,
    explanation: "L'approche hybride permet de garder le contrôle (base vectorielle interne locale Qdrant) tout en exploitant la puissance du Cloud via des API sécurisées (Azure OpenAI)."
  }
]

export function Module5QuizSection() {
  return <ModuleQuiz moduleNumber={5} title="Quiz : RAG & Moteur de Connaissance" questions={questions} />
}
