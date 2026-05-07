import { 
  Brain, 
  Network, 
  Wrench, 
  Shield, 
  LucideIcon,
  FileText,
  MessageSquare,
  BookOpen,
  Target,
  Zap,
  Database,
  Lock,
  Users,
  TrendingUp,
  CheckCircle2,
  Clock,
  BarChart3,
  Cpu,
  Eye,
  Bot,
  Layers,
  GitBranch,
  Settings,
  Scale,
  FileCheck
} from "lucide-react"

export interface Module {
  id: string
  number: number
  title: string
  subtitle: string
  duration: string
  timeSlot: string
  icon: LucideIcon
  color: string
  objectives: string[]
  topics: Topic[]
  exercises?: Exercise[]
  keyTakeaways: string[]
}

export interface Topic {
  title: string
  description: string
  icon?: LucideIcon
  details?: string[]
}

export interface Exercise {
  title: string
  description: string
  duration: string
  type: "quiz" | "atelier" | "demo" | "exercice"
}

export interface KPI {
  value: string
  label: string
  description?: string
}

export interface UseCase {
  id: string
  title: string
  problem: string
  solution: string
  architecture: string[]
  kpis: KPI[]
  dataInputs: string[]
  risks: string[]
}

// Formation metadata
export const formationInfo = {
  title: "IA Opérationnelle & Architecture SI",
  subtitle: "L'Intelligence Artificielle au service de l'Excellence Opérationnelle",
  client: "Fondation Mohammed VI de Promotion des Œuvres Sociales de l'Éducation-Formation",
  clientShort: "FM6",
  duration: "1 journée (7 heures)",
  format: "Présentiel",
  location: "Casablanca, Rabat ou site DSI FM6",
  targetAudience: "Équipes DSI : Architectes SI, Développeurs, Chefs de projets techniques, Data Analysts",
  prerequisites: "Culture technique (développement ou architecture SI). Aucune expérience préalable en IA requise.",
  groupSize: "8 à 15 participants",
  language: "Français",
  providers: {
    main: "Mobiblanc",
    unit: "The Frontline Unit"
  }
}

// Strategic context
export const strategicContext = {
  challenges: [
    { value: "250 000+", label: "contacts/an", description: "Volume de contacts annuels à traiter" },
    { value: "1 000", label: "interactions/jour", description: "Interactions quotidiennes avec les adhérents" },
    { value: "18", label: "entités régionales", description: "Réseau d'agences à coordonner" },
    { value: "560 000", label: "adhérents", description: "Base d'adhérents à gérer" }
  ],
  objective: {
    from: "15 jours",
    to: "3 jours",
    label: "Réduction du délai de traitement des flux critiques"
  },
  dataTypes: [
    "Données SQL",
    "Documents PDF",
    "Images et scans",
    "Formulaires web",
    "Emails multilingues (FR/AR/Darija)"
  ],
  compliance: "Loi 09-08 & CNDP"
}

// Learning objectives
export const learningObjectives = [
  {
    icon: Brain,
    title: "Démystifier l'écosystème IA",
    description: "Machine Learning vs IA Générative - aligner DSI et Métier sur un langage commun"
  },
  {
    icon: Network,
    title: "Maîtriser les architectures d'intégration",
    description: "API REST/SOAP, RAG, IDP au sein du SI existant (CRM, Portail, SQL)"
  },
  {
    icon: Target,
    title: "Concevoir des solutions concrètes",
    description: "Supprimer les tâches manuelles répétitives des agents des 18 entités régionales"
  },
  {
    icon: Shield,
    title: "Garantir la conformité",
    description: "Loi 09-08, CNDP et sécurité des données des 560 000 adhérents"
  },
  {
    icon: FileCheck,
    title: "Produire les premiers livrables",
    description: "Cas d'usage priorisés, architecture cible, fiche de conformité"
  }
]

// Modules data
export const modules: Module[] = [
  {
    id: "module-1",
    number: 1,
    title: "Fondamentaux & État de l'Art",
    subtitle: "Le « Pourquoi » de l'IA en DSI",
    duration: "1h30",
    timeSlot: "09h00 - 10h30",
    icon: Brain,
    color: "from-orange-500 to-amber-500",
    objectives: [
      "Adopter un langage technique commun",
      "Évaluer la faisabilité des demandes métiers",
      "Distinguer les technologies IA pertinentes pour FM6"
    ],
    topics: [
      {
        title: "IA prédictive vs IA générative",
        description: "Différences fondamentales et complémentarités",
        icon: Brain,
        details: [
          "Exemples concrets dans les organismes sociaux",
          "Cas d'usage administrations publiques"
        ]
      },
      {
        title: "Machine Learning (ML)",
        description: "Apprentissage supervisé et non supervisé",
        icon: BarChart3,
        details: [
          "Classification de flux entrants",
          "Détection d'anomalies dans les dossiers adhérents"
        ]
      },
      {
        title: "Deep Learning & NLP",
        description: "Traitement du langage naturel",
        icon: MessageSquare,
        details: [
          "Compréhension des emails et réclamations",
          "Gestion arabe, français et darija"
        ]
      },
      {
        title: "Vision par ordinateur (IDP)",
        description: "Extraction automatique depuis documents scannés",
        icon: Eye,
        details: [
          "CIN, attestations, formulaires",
          "Cas spécifiques FM6"
        ]
      },
      {
        title: "IA Générative & LLMs",
        description: "GPT-4, Mistral, LLaMA",
        icon: Bot,
        details: [
          "Génération de réponses",
          "Moteurs de connaissance interne"
        ]
      },
      {
        title: "L'IA au Maroc",
        description: "Stratégie Maroc IA 2030",
        icon: Target,
        details: [
          "Programme Jazari",
          "Cadre réglementaire CNDP",
          "Souveraineté numérique"
        ]
      }
    ],
    exercises: [
      {
        title: "Quiz : Mythes et réalités de l'IA",
        description: "10 questions pour auditer les représentations initiales",
        duration: "10 min",
        type: "quiz"
      },
      {
        title: "Exercice : Classification des tâches",
        description: "Identifier parmi 8 tâches DSI lesquelles sont automatisables par ML vs IA générative",
        duration: "15 min",
        type: "exercice"
      }
    ],
    keyTakeaways: [
      "Vocabulaire IA maîtrisé",
      "Vision claire des technologies applicables",
      "Benchmarks sectoriels référencés"
    ]
  },
  {
    id: "module-2",
    number: 2,
    title: "Architecture d'Intégration SI",
    subtitle: "Le « Comment » Connecter l'IA au Socle FM6",
    duration: "1h45",
    timeSlot: "10h45 - 12h30",
    icon: Network,
    color: "from-blue-500 to-cyan-500",
    objectives: [
      "Concevoir l'IA comme service intégré (non silo)",
      "Maîtriser les patterns d'interconnexion",
      "Connecter avec CRM, Portail Adhérents, bases SQL"
    ],
    topics: [
      {
        title: "Cartographie du SI existant FM6",
        description: "Inventaire des composants concernés",
        icon: Layers,
        details: [
          "CRM, Portail Adhérents, bases SQL",
          "Flux entrants PDF/images",
          "Points d'injection IA"
        ]
      },
      {
        title: "Patterns d'intégration API",
        description: "REST vs SOAP : quand utiliser quoi",
        icon: GitBranch,
        details: [
          "API Gateway, OAuth2, rate limiting",
          "Sécurisation des appels vers modèles IA"
        ]
      },
      {
        title: "Architecture IDP",
        description: "Intelligent Document Processing",
        icon: FileText,
        details: [
          "Pipeline : ingestion → OCR → extraction → validation → injection CRM",
          "Azure Form Recognizer, AWS Textract, solutions open source"
        ]
      },
      {
        title: "Architecture RAG",
        description: "Retrieval-Augmented Generation",
        icon: BookOpen,
        details: [
          "Indexation vectorielle des procédures FM6",
          "Moteur de recherche sémantique",
          "Génération de réponses contextualisées"
        ]
      },
      {
        title: "Architecture NLP multi-canal",
        description: "Traitement des emails entrants",
        icon: MessageSquare,
        details: [
          "Tokenisation → classification → routage",
          "Gestion arabe, français, darija"
        ]
      },
      {
        title: "Human-in-the-loop (HITL)",
        description: "Validation humaine intégrée",
        icon: Users,
        details: [
          "Seuils de confiance",
          "Interfaces de validation",
          "Escalade automatique"
        ]
      },
      {
        title: "Cloud vs On-premise vs Hybride",
        description: "Options architecturales",
        icon: Database,
        details: [
          "Souveraineté des données FM6",
          "Contraintes CNDP",
          "Budgets disponibles"
        ]
      }
    ],
    exercises: [
      {
        title: "Atelier cartographie",
        description: "Dessiner l'architecture d'intégration cible pour un cas FM6",
        duration: "30 min",
        type: "atelier"
      },
      {
        title: "Analyse de code",
        description: "Examen d'un pipeline IDP en Python - identification des améliorations",
        duration: "20 min",
        type: "exercice"
      }
    ],
    keyTakeaways: [
      "Patterns d'intégration maîtrisés",
      "Vision architecture cible FM6",
      "Critères de choix Cloud/On-premise"
    ]
  },
  {
    id: "module-3",
    number: 3,
    title: "Ateliers de Co-conception PAR",
    subtitle: "Le « Quoi » Automatiser en Priorité",
    duration: "2h00",
    timeSlot: "13h30 - 15h30",
    icon: Wrench,
    color: "from-emerald-500 to-teal-500",
    objectives: [
      "Modéliser les 2 piliers IA pour FM6",
      "Produire des fiches de cadrage opérationnelles",
      "Préparer les dossiers pour comité de validation"
    ],
    topics: [
      {
        title: "Atelier A - NLP : Classification & Routage",
        description: "Traitement intelligent des réclamations",
        icon: MessageSquare,
        details: [
          "Tri de 1000 emails/messages quotidiens",
          "Routage vers services/agences régionales",
          "Réduction délai : 15j → 3j"
        ]
      },
      {
        title: "Atelier B - RAG : Moteur de Connaissance",
        description: "Recherche sémantique sur Manuel PAR",
        icon: BookOpen,
        details: [
          "Indexation vectorielle du PAR",
          "Réponses en langage naturel",
          "Citation des sources"
        ]
      }
    ],
    exercises: [
      {
        title: "Annotation de corpus",
        description: "Annoter 20 messages fictifs selon la taxonomie FM6",
        duration: "20 min",
        type: "exercice"
      },
      {
        title: "Démo RAG live",
        description: "Interrogation d'un mini-RAG pré-chargé avec procédures FM6",
        duration: "15 min",
        type: "demo"
      }
    ],
    keyTakeaways: [
      "Fiches de cadrage NLP et RAG produites",
      "Taxonomie des réclamations FM6",
      "Prototype RAG fonctionnel testé"
    ]
  },
  {
    id: "module-4",
    number: 4,
    title: "Gouvernance, CNDP & Confiance",
    subtitle: "Le « Régalien » avant le Déploiement",
    duration: "1h15",
    timeSlot: "15h45 - 17h00",
    icon: Shield,
    color: "from-red-500 to-rose-500",
    objectives: [
      "Garantir déploiement éthique et sécurisé",
      "Maîtriser conformité Loi 09-08",
      "Positionner DSI comme garant de souveraineté"
    ],
    topics: [
      {
        title: "Loi 09-08 : obligations",
        description: "Bases légales du traitement",
        icon: Scale,
        details: [
          "Droits des adhérents (accès, rectification, opposition)",
          "Déclarations obligatoires CNDP",
          "Sanctions encourues"
        ]
      },
      {
        title: "Privacy-by-Design",
        description: "Protection dès la conception",
        icon: Lock,
        details: [
          "Minimisation des données",
          "Durée de conservation des logs IA",
          "Droit à l'effacement"
        ]
      },
      {
        title: "Anonymisation & pseudonymisation",
        description: "Techniques opérationnelles",
        icon: Shield,
        details: [
          "Masquage CIN/affiliation",
          "k-anonymité, differential privacy"
        ]
      },
      {
        title: "Gestion des biais algorithmiques",
        description: "Audit et équité",
        icon: BarChart3,
        details: [
          "Détection biais de représentation",
          "Métriques d'équité",
          "Tests de dérive"
        ]
      },
      {
        title: "Charte d'usage de l'IA FM6",
        description: "Gouvernance interne",
        icon: FileCheck,
        details: [
          "Périmètre d'autorisation",
          "Outils approuvés",
          "Interdits (Shadow AI)"
        ]
      },
      {
        title: "Comité de gouvernance IA",
        description: "Organisation et pilotage",
        icon: Users,
        details: [
          "Composition : DSI, DPO, Directeur Métier, Juriste",
          "Indicateurs de pilotage",
          "Escalade des cas critiques"
        ]
      }
    ],
    exercises: [
      {
        title: "Cas pratique conformité",
        description: "Checklist Loi 09-08 appliquée aux cas d'usage des ateliers",
        duration: "15 min",
        type: "exercice"
      },
      {
        title: "Rédaction charte IA",
        description: "Ébauche collective : 6 articles fondamentaux",
        duration: "20 min",
        type: "atelier"
      }
    ],
    keyTakeaways: [
      "Checklist conformité Loi 09-08",
      "Ébauche charte IA FM6",
      "Composition comité gouvernance définie"
    ]
  }
]

// Use cases data
export const useCases: UseCase[] = [
  {
    id: "nlp-reclamations",
    title: "NLP : Classification & Routage des Réclamations",
    problem: "Tri manuel de 1 000 emails/messages quotidiens, routage vers les bons services ou agences régionales - délais de réponse supérieurs à 15 jours",
    solution: "Moteur NLP de classification multi-labels : nature de la réclamation + entité destinataire",
    architecture: [
      "Prétraitement (normalisation, détection de langue)",
      "Modèle de classification (fine-tuning sur historique FM6)",
      "Règles de routage",
      "Notification agent",
      "Dashboard suivi"
    ],
    kpis: [
      { value: ">90%", label: "Précision classification" },
      { value: "<5s", label: "Délai de routage" },
      { value: "15j → 3j", label: "Réduction délai traitement" }
    ],
    dataInputs: [
      "Emails entrants (Outlook)",
      "Formulaires web Portail Adhérents",
      "SMS",
      "Langues : arabe, français, darija"
    ],
    risks: [
      "Darija non standardisé : enrichissement continu du corpus",
      "Faux positifs : seuil de confiance avec fallback humain"
    ]
  },
  {
    id: "rag-manuel-par",
    title: "RAG : Moteur de Connaissance sur Manuel PAR",
    problem: "Le manuel de procédures PAR est difficile à consulter - perte de temps et réponses hétérogènes selon les agences",
    solution: "Moteur RAG : indexation vectorielle du PAR + LLM pour réponses en langage naturel avec citation de la source",
    architecture: [
      "Chunking du document",
      "Embeddings vectoriels (OpenAI/Mistral)",
      "Base vectorielle (ChromaDB/Qdrant)",
      "LLM avec contexte RAG",
      "Interface chatbot agent",
      "Logs d'usage"
    ],
    kpis: [
      { value: ">80%", label: "Résolution 1ère intention" },
      { value: "-40%", label: "Appels inter-agences" },
      { value: ">4/5", label: "Satisfaction agent" }
    ],
    dataInputs: [
      "Manuel PAR (PDF multi-chapitres)",
      "Circulaires internes",
      "Notes de service"
    ],
    risks: [
      "Questions hors périmètre : détection et escalade",
      "Mode confidentiel : données non transmises au cloud"
    ]
  }
]

// Resources provided
export const resources = [
  { title: "Support de formation", description: "Document PDF/slides complet couvrant les 4 modules", icon: FileText },
  { title: "Glossaire IA & Data", description: "60 termes clés : de l'API au zero-shot learning", icon: BookOpen },
  { title: "Fiches de cadrage use case", description: "2 fiches produites : NLP (Réclamation), RAG (PAR)", icon: Target },
  { title: "Checklist conformité Loi 09-08", description: "14 points de contrôle avant déploiement IA", icon: CheckCircle2 },
  { title: "Ébauche Charte IA FM6", description: "Modèle inspiré des bonnes pratiques CNDP", icon: Shield },
  { title: "Architecture de référence", description: "Schéma type pour intégrer un module IA dans le SI FM6", icon: Network },
  { title: "Benchmark organismes sociaux", description: "Synthèse CNAF, NHS, SSA - cas transposables", icon: BarChart3 },
  { title: "Template fiche projet IA", description: "Document réutilisable pour soumission COMEX", icon: FileCheck }
]

// Benefits
export const benefits = [
  {
    title: "Gain de temps majeur",
    description: "Réduction drastique des tâches de saisie et de tri pour les 18 entités",
    kpi: "15j → 3j sur flux critiques",
    icon: Clock
  },
  {
    title: "Qualité des données",
    description: "Diminution des erreurs humaines lors de la création et mise à jour des dossiers",
    kpi: "Taux d'erreur < 0,5%",
    icon: CheckCircle2
  },
  {
    title: "Sécurisation technique",
    description: "Maîtrise des prérequis d'architecture avant déploiement",
    kpi: "Conformité Loi 09-08 dès la conception",
    icon: Shield
  },
  {
    title: "Autonomie DSI",
    description: "Capacité à évaluer, cadrer et piloter un projet IA sans dépendance externe",
    kpi: "Montée en compétences mesurable",
    icon: TrendingUp
  },
  {
    title: "Alignement stratégique",
    description: "Langage commun DSI-Métier pour accélérer les décisions",
    kpi: "-50% délais de cadrage",
    icon: Users
  }
]

// Schedule
export const schedule = [
  { time: "09h00 - 10h30", module: "Module 1", title: "Fondamentaux & État de l'Art", duration: "1h30" },
  { time: "10h30 - 10h45", module: "Pause", title: "Pause café", duration: "15 min" },
  { time: "10h45 - 12h30", module: "Module 2", title: "Architecture d'Intégration SI", duration: "1h45" },
  { time: "12h30 - 13h30", module: "Déjeuner", title: "Pause déjeuner", duration: "1h00" },
  { time: "13h30 - 15h30", module: "Module 3", title: "Ateliers de Co-conception PAR", duration: "2h00" },
  { time: "15h30 - 15h45", module: "Pause", title: "Pause café", duration: "15 min" },
  { time: "15h45 - 17h00", module: "Module 4", title: "Gouvernance, CNDP & Confiance", duration: "1h15" },
  { time: "17h00", module: "Clôture", title: "Remise des attestations", duration: "-" }
]

// Helper functions
export function getModuleById(id: string): Module | undefined {
  return modules.find(m => m.id === id)
}

export function getUseCaseById(id: string): UseCase | undefined {
  return useCases.find(uc => uc.id === id)
}
