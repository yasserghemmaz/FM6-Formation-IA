"use client"
import { ModuleQuiz, Question } from "@/components/ui/module-quiz"

const questions: Question[] = [
  {
    question: "Pourquoi le traitement de la Darija est-il un défi majeur pour les LLMs standards ?",
    options: [
      "La Darija est trop complexe mathématiquement",
      "C'est une langue peu dotée (low-resource) dans les corpus d'entraînement web",
      "Les LLM refusent de la traiter pour des raisons de sécurité",
      "L'alphabet arabe n'est pas supporté"
    ],
    answer: 1,
    explanation: "Les modèles comme GPT sont entraînés à 90% sur de l'anglais. La Darija, surtout écrite en caractères latins (franco-arabe), est très peu représentée."
  },
  {
    question: "Quelle approche représente un 'Quick Win' pour traiter la Darija ?",
    options: [
      "Entraîner un modèle de 70 milliards de paramètres depuis zéro",
      "Utiliser une étape de traduction intermédiaire (Darija -> Français/Arabe) avant classification",
      "Interdire l'usage de la Darija aux adhérents",
      "Construire un dictionnaire exhaustif de tous les mots"
    ],
    answer: 1,
    explanation: "La traduction intermédiaire est facile à implémenter via API et donne de bons résultats immédiats sans nécessiter d'entraînement complexe (Fine-tuning)."
  },
  {
    question: "Quel est l'avantage du 'Dictionnaire Métier Interne' ?",
    options: [
      "Il traduit des paragraphes entiers parfaitement",
      "Il est coûteux mais très intelligent",
      "Il est rapide, peu coûteux et très précis pour détecter des mots-clés spécifiques (ex: 'rdatli' = remboursement)",
      "Il nécessite des serveurs GPU surpuissants"
    ],
    answer: 2,
    explanation: "Un simple mapping de mots-clés est une règle métier déterministe, ce qui coûte zéro en inférence IA tout en résolvant beaucoup de cas simples."
  }
]

export function Module4QuizSection() {
  return <ModuleQuiz moduleNumber={4} title="Quiz : NLP & Défi Darija" questions={questions} />
}
