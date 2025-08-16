window.CRITERIA = [
  {
    id: "geo_service_area",
    title: "Geographical Service Area Alignment",
    description: "Determine how well the funding serves the funder's geographical service area.",
    metric: "weighted_sum",
    thresholds: [
      { gte: 3.0, score: 5, description: "Aligned with our service area." },
      { gte: 1.5, lte: 2.99, score: 3, description: "Serves regional geography with some overlap." },
      { lt: 1.5, score: 1, description: "Limited to no services in our service area." }
    ],
    patterns: [
      { rx: "\\bBarre\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bBarre\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bBarre\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bBerlin\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bBerlin\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bBerlin\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bBurke\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bBurke\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bBurke\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bBurlington\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bBurlington\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bBurlington\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bConcord\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bConcord\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bConcord\\b)", "flags": "i", "w": 0.8 },
      { rx: "(?:\\bConcord\\b.{0,80}\\b(New\\s+Hampshire|NH)\\b|\\b(New\\s+Hampshire|NH)\\b.{0,80}\\bConcord\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bDanville\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bDanville\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bDanville\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bDerby\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bDerby\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bDerby\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bGreensboro\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bGreensboro\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bGreensboro\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bGroveton\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bGroveton\\b.{0,80}\\b(New\\s+Hampshire|NH)\\b|\\b(New\\s+Hampshire|NH)\\b.{0,80}\\bGroveton\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bHardwick\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bHardwick\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bHardwick\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bIsland\\s+Pond\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bIsland\\s+Pond\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bIsland\\s+Pond\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bLancaster\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bLancaster\\b.{0,80}\\b(New\\s+Hampshire|NH)\\b|\\b(New\\s+Hampshire|NH)\\b.{0,80}\\bLancaster\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bLyndon\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bLyndon\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bLyndon\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bLunenburg\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bLunenburg\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bLunenburg\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bLyndonville\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bLyndonville\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bLyndonville\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bLittleton\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bLittleton\\b.{0,80}\\b(New\\s+Hampshire|NH)\\b|\\b(New\\s+Hampshire|NH)\\b.{0,80}\\bLittleton\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bMaidstone\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bMaidstone\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bMaidstone\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bNewport\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bNewport\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bNewport\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bPeacham\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bPeacham\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bPeacham\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bSt\\.?\\s+Johnsbury\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bSt\\.?\\s+Johnsbury\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bSt\\.?\\s+Johnsbury\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bWhitefield\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bWhitefield\\b.{0,80}\\b(New\\s+Hampshire|NH)\\b|\\b(New\\s+Hampshire|NH)\\b.{0,80}\\bWhitefield\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bWilliston\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bWilliston\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bWilliston\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bWalden\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bWalden\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bWalden\\b)", "flags": "i", "w": 0.8 },

      { rx: "\\bWaterford\\b", "flags": "i", "w": 1 },
      { rx: "(?:\\bWaterford\\b.{0,80}\\b(Vermont|VT)\\b|\\b(Vermont|VT)\\b.{0,80}\\bWaterford\\b)", "flags": "i", "w": 0.8 }
    ],
    // NEW: optional priority weights (keys can include spaces/dots; case-insensitive)
    priority_weight: {
      "Barre": 1, "Berlin": 1, "Burke": 2, "Burlington": 2, "Concord": 1, "Danville": 1, "Derby": 1,
      "Greensboro": 1, "Groveton": 1, "Hardwick": 1, "Island Pond": 1, "Lancaster": 2, "Lyndon": 2,
      "Lunenburg": 1, "Lyndonville": 2, "Littleton": 2, "Maidstone": 1, "Newport": 2, "Peacham": 1,
      "St. Johnsbury": 2, "Whitefield": 1, "Williston": 1, "Walden": 1, "Waterford": 1
    },
  },
  {
    id: "non_profit_designated",
    title: "Non Profit designated",
    description: "Determine whether non-profit language is present.",
    metric: "prob",
    bias: -1.8,
    thresholds: [
      { gte: 0.65, score: 5, description: "Strong non-profit signals present." },
      { gte: 0.40, lte: 0.6499, score: 5, description: "Some non-profit indicators present." },
      { lt: 0.40, score: 1, description: "No strong non-profit language detected." }
    ],
    patterns: [
      { rx: "\\bnon[\\s\\-]?profit(?:\\s+org(?:anization)?)?\\b", flags: "i", w: 1.5 },
      { rx: "\\bnot[\\s\\-]?for[\\s\\-]?profit\\b", flags: "i", w: 1.3 },
      { rx: "\\b501\\s*\\(?c\\)?\\s*3\\b", flags: "i", w: 2.0 },
      { rx: "\\b501\\s*\\(?c\\)?\\s*4\\b", flags: "i", w: 1.5 },
      { rx: "\\btax[\\s\\-]?deductible\\b", flags: "i", w: 1.8 },
      { rx: "\\bcharit(?:y|able)\\s+org(?:anization)?\\b", flags: "i", w: 1.4 },
      { rx: "\\bcharitable\\s+foundation\\b", flags: "i", w: 1.6 },
      { rx: "\\bcharitable\\s+trust\\b", flags: "i", w: 1.6 },
      { rx: "\\bdonor\\s+advised\\s+fund\\b", flags: "i", w: 1.7 },
      { rx: "\\bpublic\\s+charity\\b", flags: "i", w: 1.4 },
      { rx: "\\bprivate\\s+foundation\\b", flags: "i", w: 1.4 },
      { rx: "\\bregistered\\s+charity\\b", flags: "i", w: 1.3 },
      { rx: "\\bexempt\\s+organization\\b", flags: "i", w: 1.3 },
      { rx: "\\bein\\s*[:#]?\\s*\\d{2}-\\d{7}", flags: "i", w: 1.9 },
      { rx: "\\bgrant[\\s\\-]?seeking\\b", flags: "i", w: 1.1 },
      { rx: "\\bsection\\s+501\\b", flags: "i", w: 1.2 },
      { rx: "\\btitle\\s+26\\b.*501", flags: "i", w: 1.3 },
      { rx: "\\bdonations\\s+are\\s+deductible\\b", flags: "i", w: 1.7 },
      { rx: "\\bnonprofit\\s+corporation\\b", flags: "i", w: 1.3 },
      { rx: "\\bvolunteer\\s+fire\\s+department\\b", flags: "i", w: 1.2 }
    ]
  },

  {
    id: "funding_priorities_alignment",
    title: "Funding Priorities Alignment",
    description: "Assess how well the proposal aligns with the funder's funding priorities.",
    metric: "unique_hits",
    thresholds: [
      { gte: 2, score: 5, description: "Strong alignment with multiple funding priorities." },
      { gte: 1, lte: 1, score: 3, description: "Alignment with at least one funding priority." },
      { lt: 1, score: 1, description: "Minimal or no alignment with funding priorities." }
    ],
    patterns: [
      { rx: "\\bAffordable\\s+housing\\b", flags: "i", w: 1 },
      { rx: "\\bCultural\\s+and\\s+performing\\s+arts\\b", flags: "i", w: 1 },
      { rx: "\\bHealthcare,?\\s+education,?\\s+and\\s+human\\s+services\\b", flags: "i", w: 1 },
      { rx: "\\bEnvironmental\\s+and\\s+preservation\\s+programs\\b", flags: "i", w: 1 },
      { rx: "\\bSmall\\s+business\\s+job,?\\s+and\\s+economic\\s+development\\s+programs\\b", flags: "i", w: 1 },

      // Keep the original long-form LMI phrase (optional — counts as an indicator on its own)
      { rx: "\\bServices\\s+targeted\\s+primarily\\s+to\\s+low\\s+and\\s+moderate\\s+income\\s+individuals\\s+and\\s+families\\b", flags: "i", w: 1 },
    
      {
        // LMI + REQUIRED qualifier within ~200 chars
        rx: "\\blow\\s*to\\s*moderate\\s*-?\\s*income\\b[\\s\\S]{0,200}?(?:\\b(?:yes|y)\\b|\\b(?:no\\s+more\\s+than|no\\s+less\\s+than|more\\s+than|less\\s+than|at\\s+least|at\\s+most|over|under)\\b\\s*\\d{1,3}(?:\\.\\d+)?\\s*(?:%|percent)|[><]=?\\s*\\d{1,3}(?:\\.\\d+)?\\s*%?)",
        flags: "i",
        w: 1
      },

      // Your earlier “inclusive/inclusion/community impact” combined as one indicator
      { rx: "(?:\\b(?:inclusive|inclusion)\\b|\\bcommunity\\s+impact\\b)", flags: "i", w: 1 }
    ]
  },
  {
    id: "funding_amount_requested",
    title: "Funding Amount Requested",
    description: "Assess the size of the funding request relative to typical grants.",
    metric: "amount_usd",
    amount_mode: "max",                   // ← was "min"
    thresholds: [
      { lt: 1000, score: 5, description: "Less than $1,000." },
      { gte: 1000, lte: 2500, score: 3, description: "$1,000 to $2,500." },
      { gt: 2500, score: 1, description: "Greater than $2,500." }
    ],
    patterns: [
      // Label-style (currency REQUIRED)
      { rx: "\\bAmount\\s+of\\s+request\\s*:\\s*(?:\\$|US\\$|USD)\\s*[\\d,]+(?:\\.\\d+)?", flags: "i", w: 1, extract: "usd", strict: true },
      { rx: "\\bAmount\\s+of\\s+request\\b[^\\n\\r$]{0,40}(?:\\$|US\\$|USD)\\s*[\\d,]+(?:\\.\\d+)?", flags: "i", w: 1, extract: "usd", strict: true },
      { rx: "\\bAmount\\s+(?:requested|request)\\s*:\\s*(?:\\$|US\\$|USD)\\s*[\\d,]+(?:\\.\\d+)?", flags: "i", w: 1, extract: "usd", strict: true },
      { rx: "\\bRequested\\s+amount\\s*:\\s*(?:\\$|US\\$|USD)\\s*[\\d,]+(?:\\.\\d+)?", flags: "i", w: 1, extract: "usd", strict: true },

      // Phrase + amount (currency OR k/thousand REQUIRED)
      { rx: "(?:grant|funding)\\s+request[^\\n\\r$]{0,30}(?:(?:\\$|US\\$|USD)\\s*[\\d,]+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?\\s*(?:k|thousand)\\b)", flags: "i", w: 1, extract: "usd", strict: true },
      { rx: "request(?:ed)?\\s+amount[^\\n\\r$]{0,10}(?:(?:\\$|US\\$|USD)\\s*[\\d,]+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?\\s*(?:k|thousand)\\b)", flags: "i", w: 1, extract: "usd", strict: true }
    ]
  },
  {
    id: "customer_relationship",
    title: "Customer Relationship",
    description: "Evaluate the existing relationship between the funding requestor and the funder.",
    metric: "weighted_sum",
    thresholds: [
      { gte: 2.0, score: 5, description: "Significant or long standing deposit relationship with us." },
      { gte: 0.3, lte: 1.99, score: 3, description: "New or small relationship with us." },
      { lt: 0.3, score: 0, description: "No relationship with us." }
    ],
    patterns: [
      { rx: "\\blong[-\\s]?standing\\b", flags: "i", w: 1.2 },
      { rx: "\\b(customer|client)\\s+since\\s+\\d{4}\\b", flags: "i", w: 1.8 },
      { rx: "\\bsince\\s+\\d{4}\\b", flags: "i", w: 1.2 },
      { rx: "\\bprimary\\s+(bank|banking)\\s+relationship\\b", flags: "i", w: 1.6 },
      { rx: "\\boperating\\s+account\\b", flags: "i", w: 1.2 },
      { rx: "\\bbusiness\\s+checking\\b", flags: "i", w: 1.2 },
      { rx: "\\b(deposit|deposits)\\s+(with\\s+us|with\\s+the\\s+bank|at\\s+our\\s+bank)\\b", flags: "i", w: 1.6 },
      { rx: "\\btreasury\\s+management\\b", flags: "i", w: 1.0 },
      { rx: "\\bmerchant\\s+services\\b", flags: "i", w: 1.0 },
      { rx: "\\bACH\\s+payroll\\b", flags: "i", w: 1.0 },

      { rx: "\\bnew\\s+(account|relationship)\\b", flags: "i", w: 0.7 },
      { rx: "\\brecently\\s+opened\\b", flags: "i", w: 0.6 },
      { rx: "\\bsmall\\s+balance\\b", flags: "i", w: 0.6 },
      { rx: "\\blimited\\s+deposits?\\b", flags: "i", w: 0.6 },
      { rx: "\\blow\\s+balance\\b", flags: "i", w: 0.6 },

      { rx: "\\bno\\s+(prior|existing)\\s+relationship\\b", flags: "i", w: -2.0 },
      { rx: "\\bnot\\s+(currently|presently)\\s+(a\\s+)?customer\\b", flags: "i", w: -2.0 },
      { rx: "\\bnew\\s+to\\s+(the\\s+)?bank\\b", flags: "i", w: -1.0 },
      { rx: "\\bno\\s+relationship\\b", flags: "i", w: -2.0 }
    ]
  }
];