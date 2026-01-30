---
title: "Iatrogenics"
description: "Harm caused by the healer—when intervention makes things worse"
---

## Definition

**Iatrogenics** (from Greek: *iatros* = healer) originally referred to harm caused by medical treatment. Taleb extends it to **any harm caused by intervention**, especially well-intentioned intervention in complex systems.

```mermaid
flowchart TB
    PROBLEM["Problem Perceived"]
    INTERVENTION["Intervention"]

    PROBLEM --> INTERVENTION

    subgraph OUTCOMES["Possible Outcomes"]
        HELP["✅ Actually Helps<br/>(Intended)"]
        NEUTRAL["⚖️ No Effect<br/>(Waste)"]
        HARM["❌ Makes Worse<br/>(Iatrogenic)"]
    end

    INTERVENTION --> HELP
    INTERVENTION --> NEUTRAL
    INTERVENTION --> HARM

    style HELP fill:#c8e6c9
    style NEUTRAL fill:#fff9c4
    style HARM fill:#ffcdd2
```

## The Hidden Epidemic

Iatrogenics is often invisible because:

| Harm | Visibility |
|------|------------|
| From inaction | Highly visible ("You did nothing!") |
| From action | Hidden (blamed on original problem) |

```mermaid
flowchart LR
    subgraph VISIBLE["Visible Harm"]
        V["Harm from<br/>NOT acting"]
    end

    subgraph HIDDEN["Hidden Harm"]
        H["Harm from<br/>acting"]
    end

    BIAS["Action Bias"]

    VISIBLE -->|"Drives"| BIAS
    HIDDEN -->|"Ignored"| BIAS

    style VISIBLE fill:#ffcdd2
    style HIDDEN fill:#fff9c4
```

## Domains of Iatrogenics

### Medical

```mermaid
flowchart TB
    subgraph MEDICAL["Medical Iatrogenics"]
        M1["Unnecessary surgeries"]
        M2["Drug side effects"]
        M3["Hospital infections"]
        M4["Overdiagnosis"]
        M5["Treatment cascades"]
    end

    HARM_M["Patient Harm"]

    MEDICAL --> HARM_M

    style MEDICAL fill:#ffcdd2
    style HARM_M fill:#ffcdd2
```

### Economic

| Intervention | Intended | Iatrogenic Effect |
|--------------|----------|-------------------|
| Bailouts | Save economy | Moral hazard, bigger crises |
| Interest rates | Stabilize | Asset bubbles |
| Subsidies | Help sector | Distorted markets |
| Regulation | Protect | Compliance burden, reduced innovation |

### Social

```mermaid
flowchart TB
    subgraph SOCIAL["Social Iatrogenics"]
        S1["Overprotective parenting"]
        S2["Excessive schooling"]
        S3["Helicopter management"]
        S4["Paternalistic policies"]
    end

    WEAKNESS["Creates Weakness"]

    SOCIAL --> WEAKNESS

    style SOCIAL fill:#ffcdd2
    style WEAKNESS fill:#ffcdd2
```

## The Intervention Calculus

When to intervene:

```mermaid
flowchart TB
    CONDITION["Condition"]

    CONDITION --> SEVERE["Severe / Acute?"]

    SEVERE -->|"Yes"| BENEFIT["High benefit potential"]
    SEVERE -->|"No"| RISK["Risk may exceed benefit"]

    BENEFIT --> INTERVENE["Consider Intervention"]
    RISK --> WAIT["Via Negativa:<br/>Wait / Do nothing"]

    style INTERVENE fill:#c8e6c9
    style WAIT fill:#c8e6c9
```

### The Severity Rule

| Condition Severity | Intervention Justified? |
|-------------------|------------------------|
| **Life-threatening** | Yes, always |
| **Serious** | Usually |
| **Moderate** | Maybe—weigh carefully |
| **Mild** | Rarely |
| **Trivial** | Almost never |

## Causes of Iatrogenics

```mermaid
flowchart TB
    subgraph CAUSES["Root Causes"]
        C1["Action bias"]
        C2["No skin in the game"]
        C3["Complexity ignorance"]
        C4["Second-order blindness"]
        C5["Incentive misalignment"]
    end

    IATROGENIC["Iatrogenic Harm"]

    CAUSES --> IATROGENIC

    style CAUSES fill:#fff9c4
    style IATROGENIC fill:#ffcdd2
```

## The Tocqueville Effect

As problems decrease, attention to remaining problems increases:

```mermaid
flowchart TB
    PROGRESS["Problems Decrease"]
    SENSITIVITY["Sensitivity Increases"]
    INTERVENTION["More Interventions"]
    IATROGENICS["More Iatrogenics"]

    PROGRESS --> SENSITIVITY --> INTERVENTION --> IATROGENICS

    style PROGRESS fill:#c8e6c9
    style IATROGENICS fill:#ffcdd2
```

## Preventing Iatrogenics

### The Hippocratic Principle

> "First, do no harm"

```mermaid
flowchart LR
    HIPPOCRATES["Hippocratic Approach"]

    HIPPOCRATES --> H1["Consider doing nothing"]
    HIPPOCRATES --> H2["Weigh harm potential"]
    HIPPOCRATES --> H3["Intervene only if necessary"]
    HIPPOCRATES --> H4["Monitor for harm"]

    style HIPPOCRATES fill:#c8e6c9
```

### Questions Before Intervening

1. **Is this serious enough to warrant intervention?**
2. **What's the evidence the intervention helps?**
3. **What are the known side effects?**
4. **What are the unknown side effects?**
5. **Would the problem resolve on its own?**
6. **Who bears the cost if I'm wrong?**

```mermaid
flowchart TB
    URGE["Urge to Intervene"]

    URGE --> CHECK["Run Checklist"]

    CHECK -->|"Passes"| INTERVENE["Intervene Carefully"]
    CHECK -->|"Fails"| ABSTAIN["Abstain"]

    style ABSTAIN fill:#c8e6c9
    style INTERVENE fill:#fff9c4
```

## The Agency Problem in Iatrogenics

Those who intervene often don't bear the costs:

```mermaid
flowchart TB
    INTERVENER["Intervener"]

    INTERVENER -->|"If helps"| CREDIT["Gets Credit"]
    INTERVENER -->|"If harms"| BLAME["Patient/System Bears Cost"]

    INCENTIVE["Incentive to Over-Intervene"]

    CREDIT --> INCENTIVE
    BLAME --> INCENTIVE

    style INCENTIVE fill:#ffcdd2
```

## Chapter References

- [Chapter 7: Naive Intervention](/chapters/07-naive-intervention/overview/) - Full exploration
- [Chapter 21: Medicine, Convexity, Opacity](/chapters/21-medicine-convexity/overview/) - Medical application
- [Chapter 8: Prediction](/chapters/08-prediction/overview/) - Intervention based on prediction

## Related Concepts

- [Via Negativa](/concepts/via-negativa/) - The antidote
- [Skin in the Game](/concepts/skin-in-game/) - Preventing iatrogenics
- [Optionality](/concepts/optionality/) - Alternative to intervention

## Key Quotes

> "The first principle is that you must not fool yourself—and you are the easiest person to fool."

> "In the complex world, the notion of 'cause' itself is suspect; it is either nearly impossible to detect or not really defined."

> "The doctor who did most for the human race was the one who taught them to wash their hands."
