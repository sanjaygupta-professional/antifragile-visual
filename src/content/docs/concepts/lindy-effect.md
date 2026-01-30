---
title: "Lindy Effect"
description: "For non-perishable things, life expectancy increases with age—the old is likely to outlast the new"
---

## Definition

The **Lindy Effect** states that for non-perishable things (ideas, technologies, books), **expected future life expectancy is proportional to current age**. Something that has survived 100 years can be expected to survive another 100 years.

```mermaid
flowchart TB
    subgraph PERISHABLE["🥛 PERISHABLE"]
        P1["Humans, food, machines"]
        P2["Age = closer to death"]
        P3["Old = LESS time remaining"]
    end

    subgraph NON_PERISHABLE["📚 NON-PERISHABLE"]
        N1["Ideas, books, technologies"]
        N2["Age = proof of robustness"]
        N3["Old = MORE time remaining"]
    end

    style PERISHABLE fill:#ffcdd2
    style NON_PERISHABLE fill:#c8e6c9
```

## The Mathematics

```mermaid
flowchart LR
    subgraph LINDY["Lindy Effect"]
        L1["Book: 100 years old"]
        L2["Expected: 100+ more years"]
        L3["Book: 1000 years old"]
        L4["Expected: 1000+ more years"]
    end

    subgraph NEW["New Item"]
        N1["Book: 1 year old"]
        N2["Expected: Very uncertain"]
        N3["Most die young"]
    end

    style LINDY fill:#c8e6c9
    style NEW fill:#fff9c4
```

## Why It Works

Time is the ultimate stress test. Survival indicates:

| Survival Period | What It Shows |
|-----------------|---------------|
| 1 year | Got past initial hype |
| 10 years | Has genuine utility |
| 100 years | Robust to cultural change |
| 1000 years | Addresses fundamental human needs |

```mermaid
flowchart TB
    ALL["All New Things"]

    ALL --> FILTER["Time's Filter"]

    FILTER -->|"Fail"| GONE["Forgotten<br/>(Most things)"]
    FILTER -->|"Survive"| REMAIN["Classics<br/>(Lindy-approved)"]

    style GONE fill:#ffcdd2
    style REMAIN fill:#c8e6c9
```

## Neomania: The Opposite Error

**Neomania** is the pathological love of the new:

```mermaid
flowchart TB
    subgraph NEOMANIA["❌ Neomania"]
        NM1["New = Better"]
        NM2["Old = Obsolete"]
        NM3["Must have latest"]
        NM4["Discard proven"]
    end

    subgraph LINDY_WISDOM["✅ Lindy Wisdom"]
        LW1["New = Unproven"]
        LW2["Old = Battle-tested"]
        LW3["Adopt cautiously"]
        LW4["Trust tradition"]
    end

    style NEOMANIA fill:#ffcdd2
    style LINDY_WISDOM fill:#c8e6c9
```

## Applications

### Reading

```mermaid
flowchart TB
    subgraph READING_LINDY["Lindy Reading"]
        R1["Prioritize classics"]
        R2["Ancient philosophy"]
        R3["Religious texts"]
        R4["Historical works"]
    end

    subgraph WAIT["Wait and See"]
        W1["New bestsellers"]
        W2["Recent papers"]
        W3["Current trends"]
    end

    style READING_LINDY fill:#c8e6c9
    style WAIT fill:#fff9c4
```

### Technology

| Old (Lindy) | New (Unproven) |
|-------------|----------------|
| Books | E-readers |
| Walking | Treadmills |
| Cooking at home | Meal kits |
| Face-to-face | Video calls |
| Cash | Cryptocurrency |

### Diet

```mermaid
flowchart TB
    subgraph FOOD_LINDY["Lindy Foods"]
        F1["Olive oil (3000+ years)"]
        F2["Bread (10000+ years)"]
        F3["Wine (8000+ years)"]
        F4["Fermented foods (ancient)"]
    end

    subgraph FOOD_NEW["Avoid"]
        FN1["Processed foods"]
        FN2["New supplements"]
        FN3["Diet fads"]
    end

    style FOOD_LINDY fill:#c8e6c9
    style FOOD_NEW fill:#ffcdd2
```

## The Lindy Test

Before adopting something new, ask:

```mermaid
flowchart TB
    NEW_THING["New Thing"]

    Q1["Has this existed for<br/>at least 10 years?"]

    NEW_THING --> Q1

    Q1 -->|"Yes"| Q2["Is there an older<br/>alternative?"]
    Q1 -->|"No"| CAUTION["Wait and see"]

    Q2 -->|"Yes"| PREFER_OLD["Prefer older option"]
    Q2 -->|"No"| CONSIDER["Consider adopting"]

    style CAUTION fill:#fff9c4
    style PREFER_OLD fill:#c8e6c9
    style CONSIDER fill:#c8e6c9
```

## Predicting the Future

Lindy provides forecasting power:

```mermaid
flowchart LR
    subgraph PREDICT["Lindy-Based Predictions"]
        PR1["What's old will stay"]
        PR2["What's new will mostly go"]
        PR3["Core human needs persist"]
    end

    ACCURATE["More Accurate Than<br/>'Expert' Forecasts"]

    PREDICT --> ACCURATE

    style PREDICT fill:#c8e6c9
```

## Exceptions

Lindy applies to **non-perishable** things only:

| Lindy Applies | Lindy Doesn't Apply |
|---------------|---------------------|
| Ideas | Individual humans |
| Technologies | Biological organisms |
| Books | Companies |
| Religions | Specific products |
| Languages | Fashion |

## The Grandmother Heuristic

A practical Lindy test:

> Would your grandmother recognize this as food/medicine/sensible?

If not, be skeptical.

## Chapter References

- [Chapter 20: Time and Fragility](/chapters/20-time-fragility/overview/) - Full exploration
- [Chapter 22: To Live Long](/chapters/22-live-long/overview/) - Health applications
- [Chapter 15: History Written by Losers](/chapters/15-history-losers/overview/) - Survivor bias

## Related Concepts

- [Via Negativa](/concepts/via-negativa/) - Time removes the fragile
- [Antifragility](/concepts/antifragility/) - Survival through stress
- [The Triad](/concepts/the-triad/) - Classification framework

## Key Quotes

> "For the perishable, every additional day in its life translates into a shorter additional life expectancy. For the nonperishable, every additional day may imply a longer life expectancy."

> "Technology is at its best when it is invisible."
