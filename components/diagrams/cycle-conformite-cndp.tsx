"use client"

export function CycleConformiteCNDP() {
  return (
    <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-[#FF6B35]/5 to-transparent rounded-2xl">
      <svg viewBox="0 0 800 500" className="w-full max-w-2xl" preserveAspectRatio="xMidYMid meet">
        {/* Title */}
        <text x="400" y="40" fontSize="24" fontWeight="bold" textAnchor="middle" fill="#191919">
          Cycle de Conformité CNDP
        </text>

        {/* Center circle */}
        <circle cx="400" cy="270" r="100" fill="none" stroke="#FF6B35" strokeWidth="2" strokeDasharray="4,4" />
        <rect x="340" y="240" width="120" height="60" fill="white" rx="8" />
        <text x="400" y="260" fontSize="12" fontWeight="bold" textAnchor="middle" fill="#191919">
          Projet IA
        </text>
        <text x="400" y="280" fontSize="10" textAnchor="middle" fill="#191919">
          Fondation Mohammed VI
        </text>

        {/* 1. Assessment */}
        <g>
          <circle cx="580" cy="160" r="50" fill="#FFB703" />
          <text x="580" y="155" fontSize="16" fontWeight="bold" textAnchor="middle" fill="white">1</text>
          <text x="580" y="175" fontSize="10" fontStyle="italic" textAnchor="middle" fill="white">Assessment</text>
          
          <text x="580" y="235" fontSize="12" fontWeight="bold" textAnchor="middle" fill="#191919">Évaluation PII</text>
        </g>

        {/* Arrow 1 to 2 */}
        <path d="M 600 215 Q 630 270 595 315" stroke="#191919" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />

        {/* 2. Privacy Design */}
        <g>
          <circle cx="580" cy="380" r="50" fill="#00B4D8" />
          <text x="580" y="375" fontSize="16" fontWeight="bold" textAnchor="middle" fill="white">2</text>
          <text x="580" y="395" fontSize="10" fontStyle="italic" textAnchor="middle" fill="white">Design</text>

          <text x="580" y="455" fontSize="12" fontWeight="bold" textAnchor="middle" fill="#191919">Privacy by Design</text>
        </g>

        {/* Arrow 2 to 3 */}
        <path d="M 525 395 Q 400 420 280 395" stroke="#191919" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />

        {/* 3. Governance */}
        <g>
          <circle cx="220" cy="380" r="50" fill="#06D6A0" />
          <text x="220" y="375" fontSize="16" fontWeight="bold" textAnchor="middle" fill="white">3</text>
          <text x="220" y="395" fontSize="10" fontStyle="italic" textAnchor="middle" fill="white">Governance</text>

          <text x="220" y="455" fontSize="12" fontWeight="bold" textAnchor="middle" fill="#191919">Gouvernance</text>
        </g>

        {/* Arrow 3 to 4 */}
        <path d="M 205 325 Q 170 270 205 215" stroke="#191919" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />

        {/* 4. Monitoring */}
        <g>
          <circle cx="220" cy="160" r="50" fill="#8338EC" />
          <text x="220" y="155" fontSize="16" fontWeight="bold" textAnchor="middle" fill="white">4</text>
          <text x="220" y="175" fontSize="10" fontStyle="italic" textAnchor="middle" fill="white">Monitoring</text>

          <text x="220" y="235" fontSize="12" fontWeight="bold" textAnchor="middle" fill="#191919">Audit Continu</text>
        </g>

        {/* Arrow 4 to 1 */}
        <path d="M 275 145 Q 400 120 520 145" stroke="#191919" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />

        {/* Arrow marker definition */}
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#191919" />
          </marker>
        </defs>
      </svg>
    </div>
  )
}
