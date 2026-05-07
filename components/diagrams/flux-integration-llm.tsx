"use client"

export function FluxIntegrationLLM() {
  return (
    <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-[#00B4D8]/5 to-transparent rounded-2xl overflow-x-auto">
      <svg viewBox="0 0 1000 400" className="w-full min-w-max" preserveAspectRatio="xMidYMid meet">
        {/* Title */}
        <text x="500" y="35" fontSize="22" fontWeight="bold" textAnchor="middle" fill="#191919">
          Flux d&apos;Intégration LLM dans l&apos;Écosystème SI
        </text>

        {/* Sources de données */}
        <g>
          <rect x="20" y="100" width="100" height="60" fill="#FFB703" stroke="#191919" strokeWidth="2" rx="4" />
          <text x="70" y="125" fontSize="12" fontWeight="bold" textAnchor="middle" fill="white">
            Source 1
          </text>
          <text x="70" y="145" fontSize="10" textAnchor="middle" fill="white">
            SGA
          </text>

          <rect x="150" y="100" width="100" height="60" fill="#FFB703" stroke="#191919" strokeWidth="2" rx="4" />
          <text x="200" y="125" fontSize="12" fontWeight="bold" textAnchor="middle" fill="white">
            Source 2
          </text>
          <text x="200" y="145" fontSize="10" textAnchor="middle" fill="white">
            GCA
          </text>

          <rect x="280" y="100" width="100" height="60" fill="#FFB703" stroke="#191919" strokeWidth="2" rx="4" />
          <text x="330" y="125" fontSize="12" fontWeight="bold" textAnchor="middle" fill="white">
            Source 3
          </text>
          <text x="330" y="145" fontSize="10" textAnchor="middle" fill="white">
            KB PAR
          </text>
        </g>

        {/* Arrows to Ingestion */}
        <path d="M 70 160 L 70 200" stroke="#191919" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
        <path d="M 200 160 L 200 200" stroke="#191919" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
        <path d="M 330 160 L 330 200" stroke="#191919" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />

        {/* Data Ingestion */}
        <rect x="20" y="200" width="620" height="50" fill="#00B4D8" stroke="#191919" strokeWidth="2" rx="4" />
        <text x="330" y="220" fontSize="13" fontWeight="bold" textAnchor="middle" fill="white">
          Ingestion & Preprocessing
        </text>
        <text x="330" y="240" fontSize="10" textAnchor="middle" fill="white">
          Nettoyage · Tokenization · Chunking
        </text>

        {/* Arrow to Embedding */}
        <path d="M 330 250 L 330 290" stroke="#191919" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />

        {/* Embedding & Vectorization */}
        <rect x="20" y="290" width="280" height="50" fill="#06D6A0" stroke="#191919" strokeWidth="2" rx="4" />
        <text x="160" y="310" fontSize="13" fontWeight="bold" textAnchor="middle" fill="white">
          Embedding
        </text>
        <text x="160" y="330" fontSize="10" textAnchor="middle" fill="white">
          Vector DB (Milvus/Pinecone)
        </text>

        {/* Arrow to LLM */}
        <path d="M 300 315 L 380 315" stroke="#191919" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />

        {/* LLM Core */}
        <circle cx="480" cy="315" r="60" fill="#8338EC" stroke="#191919" strokeWidth="2" />
        <text x="480" y="315" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">
          LLM
        </text>
        <text x="480" y="340" fontSize="10" textAnchor="middle" fill="white">
          GPT-4 / Claude
        </text>

        {/* Arrow to Output */}
        <path d="M 540 315 L 620 315" stroke="#191919" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />

        {/* Output Processing */}
        <rect x="620" y="290" width="180" height="50" fill="#FF6B35" stroke="#191919" strokeWidth="2" rx="4" />
        <text x="710" y="310" fontSize="13" fontWeight="bold" textAnchor="middle" fill="white">
          Output
        </text>
        <text x="710" y="330" fontSize="10" textAnchor="middle" fill="white">
          Formatting · Validation
        </text>

        {/* Arrow to Applications */}
        <path d="M 710 290 L 710 250" stroke="#191919" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />

        {/* Output Applications */}
        <g>
          <rect x="620" y="100" width="100" height="60" fill="#4353FF" stroke="#191919" strokeWidth="2" rx="4" />
          <text x="670" y="125" fontSize="12" fontWeight="bold" textAnchor="middle" fill="white">
            App 1
          </text>
          <text x="670" y="145" fontSize="10" textAnchor="middle" fill="white">
            Chat
          </text>

          <rect x="750" y="100" width="100" height="60" fill="#4353FF" stroke="#191919" strokeWidth="2" rx="4" />
          <text x="800" y="125" fontSize="12" fontWeight="bold" textAnchor="middle" fill="white">
            App 2
          </text>
          <text x="800" y="145" fontSize="10" textAnchor="middle" fill="white">
            API
          </text>

          <rect x="880" y="100" width="100" height="60" fill="#4353FF" stroke="#191919" strokeWidth="2" rx="4" />
          <text x="930" y="125" fontSize="12" fontWeight="bold" textAnchor="middle" fill="white">
            App 3
          </text>
          <text x="930" y="145" fontSize="10" textAnchor="middle" fill="white">
            Webhook
          </text>
        </g>

        {/* Feedback Loop */}
        <path d="M 800 160 Q 800 180 750 180 L 670 180 L 670 250" stroke="#191919" strokeWidth="1.5" strokeDasharray="4,4" fill="none" markerEnd="url(#arrowhead-dash)" />
        <text x="750" y="195" fontSize="9" fill="#191919/70">
          Monitoring &amp; Feedback
        </text>

        {/* Arrow marker definitions */}
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#191919" />
          </marker>
          <marker id="arrowhead-dash" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#191919" />
          </marker>
        </defs>
      </svg>
    </div>
  )
}
