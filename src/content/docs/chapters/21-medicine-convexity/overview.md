---
title: "Chapter 21: Medicine, Convexity, and Opacity"
description: "Medical iatrogenics and why less intervention is often more—the case for via negativa in healthcare"
---

## Overview

This chapter applies antifragility principles to medicine, revealing massive **iatrogenics** (harm from treatment). The body is antifragile and often heals itself—medical intervention should be reserved for clear, serious conditions.

```mermaid
flowchart TB
    subgraph BODY["The Body (Antifragile)"]
        B1["Self-healing"]
        B2["Overcompensation"]
        B3["Millions of years evolved"]
        B4["Complex beyond understanding"]
    end

    subgraph MEDICINE["Medicine (Often Fragile)"]
        M1["Intervenes in complexity"]
        M2["Limited understanding"]
        M3["Side effects unknown"]
        M4["Profit motives"]
    end

    CONDITION["Health Condition"]

    CONDITION --> BODY
    CONDITION --> MEDICINE

    BODY -->|"Usually sufficient for"| MINOR["Minor Issues"]
    MEDICINE -->|"Needed for"| SEVERE["Severe/Acute Issues"]

    style BODY fill:#c8e6c9
    style MEDICINE fill:#fff9c4
    style MINOR fill:#c8e6c9
    style SEVERE fill:#ffcdd2
```

## Key Themes

### Medical Iatrogenics

Harm caused by medical treatment:

```mermaid
flowchart TB
    TREATMENT["Medical Treatment"]

    TREATMENT --> BENEFIT["Benefit<br/>(Intended)"]
    TREATMENT --> HARM["Harm<br/>(Iatrogenic)"]

    subgraph HARM_TYPES["Types of Iatrogenic Harm"]
        H1["Side effects"]
        H2["Drug interactions"]
        H3["Hospital infections"]
        H4["Overdiagnosis"]
        H5["Overtreatment"]
    end

    HARM --> HARM_TYPES

    style BENEFIT fill:#c8e6c9
    style HARM fill:#ffcdd2
    style HARM_TYPES fill:#ffcdd2
```

### The Convexity Test for Treatment

Treatment is justified when benefits are highly convex to condition severity:

| Condition | Treatment Benefit | Treatment Risk | Treat? |
|-----------|------------------|----------------|--------|
| **Life-threatening** | Huge | Acceptable | Yes |
| **Serious** | Significant | Worth it | Probably |
| **Mild** | Small | May exceed benefit | Caution |
| **Trivial** | Tiny | Likely exceeds benefit | No |

```mermaid
flowchart TB
    subgraph CONVEX_TREAT["When to Treat (Convex)"]
        CT1["Severe condition"]
        CT2["Clear diagnosis"]
        CT3["Proven treatment"]
        CT4["Benefits >> Risks"]
    end

    subgraph AVOID_TREAT["When to Avoid Treatment"]
        AT1["Mild symptoms"]
        AT2["Uncertain diagnosis"]
        AT3["Unproven treatment"]
        AT4["Benefits ≈ Risks"]
    end

    style CONVEX_TREAT fill:#c8e6c9
    style AVOID_TREAT fill:#fff9c4
```

### The Opacity Problem

We don't understand the body well enough to intervene safely in most cases:

```mermaid
flowchart TB
    BODY_COMPLEXITY["Body: 10^N Interactions"]

    MEDICAL_KNOWLEDGE["Medical Knowledge: 10^M<br/>(M << N)"]

    GAP["Knowledge Gap"]

    BODY_COMPLEXITY --> GAP
    MEDICAL_KNOWLEDGE --> GAP

    GAP --> HUBRIS["Intervention = Hubris<br/>(for non-severe conditions)"]

    style GAP fill:#ffcdd2
    style HUBRIS fill:#ffcdd2
```

### Via Negativa in Medicine

**First, do no harm** = via negativa:

```mermaid
flowchart LR
    subgraph VIA_NEGATIVA["Via Negativa Medicine"]
        VN1["Remove harm first"]
        VN2["Stop smoking before drugs"]
        VN3["Fix diet before surgery"]
        VN4["Rest before intervention"]
    end

    subgraph VIA_POSITIVA["Via Positiva Medicine"]
        VP1["Add treatment"]
        VP2["More drugs"]
        VP3["More procedures"]
        VP4["More intervention"]
    end

    style VIA_NEGATIVA fill:#c8e6c9
    style VIA_POSITIVA fill:#ffcdd2
```

### The Grandmother Test

If your grandmother wouldn't recognize it as food/medicine, be suspicious:

```mermaid
flowchart TB
    SUBSTANCE["New Substance"]

    SUBSTANCE --> LINDY_TEST["Lindy Test"]

    LINDY_TEST -->|"Passed"| LIKELY_SAFE["Likely Safe<br/>(Time-tested)"]
    LINDY_TEST -->|"Failed"| CAUTION["Caution<br/>(Unproven)"]

    style LIKELY_SAFE fill:#c8e6c9
    style CAUTION fill:#ffcdd2
```

### The Barbell of Health

```mermaid
flowchart TB
    subgraph HEALTH_BARBELL["Health Barbell"]
        SAFE["SAFE SIDE<br/><br/>Traditional food<br/>Walking<br/>Sleep<br/>Avoid toxins"]
        RISKY["'RISKY' SIDE<br/><br/>Acute care<br/>Emergency surgery<br/>Life-saving drugs"]
    end

    MIDDLE["❌ MIDDLE<br/><br/>Routine medications<br/>Elective procedures<br/>Preventive drugs for mild risks"]

    style SAFE fill:#c8e6c9
    style RISKY fill:#e3f2fd
    style MIDDLE fill:#ffcdd2
```

### Skin in the Game in Medicine

Doctors should have skin in the game:

```mermaid
flowchart TB
    DOCTOR["Doctor Recommendation"]

    ASK["Key Question:<br/>'Would you do this<br/>for yourself/family?'"]

    DOCTOR --> ASK

    ASK -->|"Yes"| CONSIDER["Consider Treatment"]
    ASK -->|"No"| DECLINE["Decline Treatment"]

    style CONSIDER fill:#c8e6c9
    style DECLINE fill:#ffcdd2
```

## Related Concepts

- [Iatrogenics](/concepts/iatrogenics/) - Full exploration
- [Via Negativa](/concepts/via-negativa/) - Subtraction principle
- [Skin in the Game](/concepts/skin-in-game/) - Aligning incentives

## Key Quotes

> "The doctor who did most for the human race was the one who taught them to wash their hands."

> "If there is something in nature you don't understand, odds are it makes sense in a deeper way that is beyond your understanding."

---

**Previous:** [Chapter 20: Time and Fragility](/chapters/20-time-fragility/overview/)

**Next:** [Chapter 22: To Live Long...](/chapters/22-live-long/overview/)
