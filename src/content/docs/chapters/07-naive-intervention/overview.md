---
title: "Chapter 7: Naive Intervention"
description: "The damage caused by well-meaning interventions that make systems more fragile—introducing iatrogenics"
---

## Overview

This chapter introduces one of Taleb's most important concepts: **iatrogenics**—harm caused by the healer. Well-intentioned interventions often make things worse, especially in complex systems.

```mermaid
flowchart TB
    PROBLEM["Problem Perceived"]
    INTERVENE["Intervention"]

    PROBLEM --> INTERVENE

    subgraph OUTCOMES["Possible Outcomes"]
        HELP["Actually Helps<br/>(Intended)"]
        NEUTRAL["No Effect<br/>(Waste)"]
        HARM["Makes Worse<br/>(Iatrogenics)"]
    end

    INTERVENE --> HELP
    INTERVENE --> NEUTRAL
    INTERVENE --> HARM

    style HELP fill:#c8e6c9
    style NEUTRAL fill:#fff9c4
    style HARM fill:#ffcdd2
```

## Key Themes

### Iatrogenics: Harm by the Healer

Originally a medical term (harm caused by doctors), Taleb extends it to all domains:

| Domain | Naive Intervention | Iatrogenic Harm |
|--------|-------------------|-----------------|
| **Medicine** | Over-prescription | Side effects, resistance |
| **Economics** | Bailouts | Moral hazard, bigger crises |
| **Parenting** | Overprotection | Weak, dependent children |
| **Education** | Over-teaching | Lost curiosity, dependency |
| **Environment** | Fire suppression | Massive wildfires |

### The Intervention Bias

Humans have a bias toward **action** over **inaction**, even when inaction is better:

```mermaid
flowchart TB
    SITUATION["Situation Requiring<br/>Decision"]

    SITUATION --> ACT["Action Bias:<br/>'Do something!'"]
    SITUATION --> WAIT["Via Negativa:<br/>'First, do no harm'"]

    ACT --> VISIBLE["Visible effort<br/>(Rewarded)"]
    ACT --> HIDDEN["Hidden damage<br/>(Ignored)"]

    WAIT --> INVISIBLE["Invisible benefit<br/>(Unrewarded)"]

    style ACT fill:#fff9c4
    style VISIBLE fill:#fff9c4
    style HIDDEN fill:#ffcdd2
    style WAIT fill:#c8e6c9
    style INVISIBLE fill:#c8e6c9
```

### Procrastination as Risk Management

Sometimes procrastination is the body's wisdom—a signal that the situation may resolve itself:

```mermaid
flowchart LR
    URGE["Urge to Intervene"]

    URGE --> WAIT["Wait and See"]
    WAIT --> RESOLVE["Problem Resolves<br/>(No intervention needed)"]
    WAIT --> PERSISTS["Problem Persists<br/>(Intervention now justified)"]

    style RESOLVE fill:#c8e6c9
    style PERSISTS fill:#fff9c4
```

### The Tocqueville Effect

As problems decrease, attention to remaining problems increases:

```mermaid
flowchart TB
    subgraph PARADOX["The Paradox"]
        P1["Problems Decrease"]
        P2["Sensitivity Increases"]
        P3["More Interventions"]
        P4["More Iatrogenics"]
    end

    P1 --> P2 --> P3 --> P4

    style PARADOX fill:#fff9c4
```

### Conditions for Safe Intervention

Intervention is justified when:

```mermaid
flowchart TB
    subgraph JUSTIFIED["✅ Intervention Justified"]
        J1["Clear, large problem"]
        J2["Proven solution"]
        J3["Benefits >> Risks"]
        J4["Irreversible damage without action"]
    end

    subgraph UNJUSTIFIED["❌ Intervention Risky"]
        U1["Minor problem"]
        U2["Unproven solution"]
        U3["Unknown side effects"]
        U4["System can self-correct"]
    end

    style JUSTIFIED fill:#c8e6c9
    style UNJUSTIFIED fill:#ffcdd2
```

## The Agency Problem

Those who intervene often bear no cost for their mistakes:

```mermaid
flowchart TB
    INTERVENER["Intervener<br/>(Doctor, Politician, Manager)"]

    INTERVENER -->|"If successful"| CREDIT["Gets Credit"]
    INTERVENER -->|"If fails"| BLAME["Others Bear Cost"]

    style CREDIT fill:#c8e6c9
    style BLAME fill:#ffcdd2
```

This creates incentives for over-intervention.

## Related Concepts

- [Iatrogenics](/concepts/iatrogenics/) - Deep dive
- [Via Negativa](/concepts/via-negativa/) - The power of not doing
- [Skin in the Game](/concepts/skin-in-game/) - Aligning incentives

## Key Quotes

> "The first principle is that you must not fool yourself—and you are the easiest person to fool."

> "In the complex world, the notion of 'cause' itself is suspect; it is either nearly impossible to detect or not really defined."

---

**Previous:** [Chapter 6: Tell Them I Love Randomness](/chapters/06-randomness/overview/)

**Next:** [Chapter 8: Prediction as a Child of Modernity](/chapters/08-prediction/overview/)
