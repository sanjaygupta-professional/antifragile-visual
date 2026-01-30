---
title: "Chapter 24: Fitting Ethics to a Profession"
description: "How different professions should have different ethical standards based on their skin in the game"
---

## Overview

This chapter argues that ethical standards should vary by profession based on the **skin in the game** structure. Those who can cause harm to others need stricter ethical constraints.

```mermaid
flowchart TB
    subgraph HIGH_SKIN["High Skin Required"]
        HS1["Doctors"]
        HS2["Engineers"]
        HS3["Pilots"]
        HS4["Direct consequence to others"]
    end

    subgraph MEDIUM_SKIN["Medium Skin"]
        MS1["Business owners"]
        MS2["Traders (own money)"]
        MS3["Craftsmen"]
        MS4["Consequences to self + customers"]
    end

    subgraph LOW_SKIN["Low Skin (Problem)"]
        LS1["Pundits"]
        LS2["Academics"]
        LS3["Consultants"]
        LS4["Bureaucrats"]
    end

    style HIGH_SKIN fill:#c8e6c9
    style MEDIUM_SKIN fill:#fff9c4
    style LOW_SKIN fill:#ffcdd2
```

## Key Themes

### The Asymmetry of Professions

Different professions have different risk structures:

| Profession | Upside | Downside | Skin Level |
|------------|--------|----------|------------|
| **Surgeon** | Save lives | Kill patients | Maximum |
| **Entrepreneur** | Wealth | Bankruptcy | High |
| **Employee** | Salary | Job loss | Medium |
| **Consultant** | Fees | Reputation only | Low |
| **Academic** | Prestige | Almost none | Minimal |

### The Hippocratic Asymmetry

Medicine shows the ideal ethical structure:

```mermaid
flowchart TB
    DOCTOR["Doctor"]

    DOCTOR --> HELP["Can Help<br/>(Uncertain)"]
    DOCTOR --> HARM["Can Harm<br/>(Certain)"]

    OATH["Hippocratic Oath:<br/>'First, do no harm'"]

    HARM -->|"Therefore"| OATH

    style HARM fill:#ffcdd2
    style OATH fill:#c8e6c9
```

### Professions Without Skin

The most dangerous professions have:

```mermaid
flowchart TB
    subgraph NO_SKIN_PROF["Professions Without Skin"]
        NSP1["Make recommendations"]
        NSP2["Face no consequences"]
        NSP3["Protected by tenure/distance"]
        NSP4["Rewarded for action, not outcome"]
    end

    subgraph EXAMPLES["Examples"]
        E1["Policy advisors"]
        E2["Management consultants"]
        E3["Financial analysts"]
        E4["Tenured professors"]
    end

    NO_SKIN_PROF --> EXAMPLES

    HARM["Potential for Harm"]

    EXAMPLES --> HARM

    style NO_SKIN_PROF fill:#ffcdd2
    style HARM fill:#ffcdd2
```

### The Ethical Via Negativa

```mermaid
flowchart LR
    subgraph VIA_POSITIVA["Via Positiva Ethics"]
        VP["Do good<br/>(Hard to define)"]
    end

    subgraph VIA_NEGATIVA["Via Negativa Ethics"]
        VN["Avoid harm<br/>(Clearer)"]
    end

    BETTER["More Robust"]

    VIA_NEGATIVA --> BETTER

    style VIA_POSITIVA fill:#fff9c4
    style VIA_NEGATIVA fill:#c8e6c9
```

### Professional Accountability

How to add skin to professions:

```mermaid
flowchart TB
    subgraph MECHANISMS["Accountability Mechanisms"]
        M1["Personal liability"]
        M2["Reputation tracking"]
        M3["Delayed compensation"]
        M4["Clawback clauses"]
        M5["Public track records"]
    end

    SKIN["Skin in the Game"]

    MECHANISMS --> SKIN

    style MECHANISMS fill:#e3f2fd
    style SKIN fill:#c8e6c9
```

### The Artisan Ideal

The craftsman/artisan as ethical ideal:

```mermaid
flowchart TB
    subgraph ARTISAN["The Artisan Model"]
        A1["Makes product"]
        A2["Signs with name"]
        A3["Bears consequences"]
        A4["Pride in quality"]
        A5["Long-term reputation"]
    end

    subgraph CORPORATE["Corporate Model"]
        C1["Follows process"]
        C2["Anonymous contribution"]
        C3["Diffused responsibility"]
        C4["Short-term metrics"]
        C5["Protected by structure"]
    end

    style ARTISAN fill:#c8e6c9
    style CORPORATE fill:#ffcdd2
```

### Words vs. Actions

```mermaid
flowchart LR
    TALKER["Those Who Talk"]
    DOER["Those Who Do"]

    TALKER -->|"Often"| NO_SKIN["No skin in the game"]
    DOER -->|"Usually"| HAS_SKIN["Has skin in the game"]

    TRUST["Trust"]

    HAS_SKIN --> TRUST
    NO_SKIN -->|"Limited"| TRUST

    style NO_SKIN fill:#ffcdd2
    style HAS_SKIN fill:#c8e6c9
    style TRUST fill:#c8e6c9
```

### The Expert Problem Revisited

Why to distrust "experts":

```mermaid
flowchart TB
    EXPERT["'Expert'"]

    QUESTION1["Do they have skin in the game?"]
    QUESTION2["What's their track record?"]
    QUESTION3["Are they paid for advice or outcome?"]

    EXPERT --> QUESTION1
    EXPERT --> QUESTION2
    EXPERT --> QUESTION3

    QUESTION1 -->|"No"| SKEPTICAL["Be Skeptical"]
    QUESTION2 -->|"Unknown"| SKEPTICAL
    QUESTION3 -->|"Advice"| SKEPTICAL

    style SKEPTICAL fill:#ffcdd2
```

## Related Concepts

- [Skin in the Game](/concepts/skin-in-game/) - Core concept
- [Iatrogenics](/concepts/iatrogenics/) - Professional harm
- [Via Negativa](/concepts/via-negativa/) - Avoiding harm

## Key Quotes

> "People who are not morally independent tend to fit ethics to their profession, rather than find a profession to fit their ethics."

> "The doer wins by doing, not convincing."

---

**Previous:** [Chapter 23: Skin in the Game](/chapters/23-skin-in-game/overview/)

**Next:** [Chapter 25: Conclusion](/chapters/25-conclusion/overview/)
