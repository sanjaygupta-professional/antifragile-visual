---
title: "Chapter 20: Time and Fragility"
description: "The Lindy Effect and how time reveals fragility—if it's old, it's likely to last longer"
---

## Overview

Book VI opens with a profound insight about time: **the Lindy Effect**. For non-perishable things (ideas, books, technologies), expected future life expectancy increases with age. This makes "old" a signal of antifragility.

```mermaid
flowchart TB
    subgraph PERISHABLE["🥛 Perishable Things"]
        P1["Humans, food, machines"]
        P2["Age = Closer to death"]
        P3["Old = Less time left"]
    end

    subgraph NONPERISHABLE["📚 Non-Perishable Things"]
        N1["Ideas, books, technologies"]
        N2["Age = Proof of robustness"]
        N3["Old = MORE time left"]
    end

    TIME["Passage of Time"]

    TIME -->|"Weakens"| PERISHABLE
    TIME -->|"Validates"| NONPERISHABLE

    style PERISHABLE fill:#ffcdd2
    style NONPERISHABLE fill:#c8e6c9
```

## Key Themes

### The Lindy Effect

```mermaid
flowchart LR
    subgraph LINDY["The Lindy Effect"]
        L1["Book 100 years old"]
        L2["Expected: 100+ more years"]
        L3["Book 1000 years old"]
        L4["Expected: 1000+ more years"]
    end

    subgraph NOTLINDY["NOT Lindy"]
        NL1["New book"]
        NL2["Expected: Short life"]
        NL3["Most books forgotten in 5 years"]
    end

    style LINDY fill:#c8e6c9
    style NOTLINDY fill:#fff9c4
```

### Time as Fragility Detector

Time is the ultimate stress test:

| Time Survived | Fragility Revealed |
|---------------|-------------------|
| 1 year | Unknown—too early |
| 10 years | Probably not terrible |
| 100 years | Robust to many stresses |
| 1000 years | Antifragile—gains from scrutiny |

```mermaid
flowchart TB
    THINGS["All Things"]

    THINGS --> TEST["Time's Test"]

    TEST -->|"Survive"| ROBUST["Robust/Antifragile<br/>Proven by time"]
    TEST -->|"Fail"| FRAGILE["Fragile<br/>Forgotten"]

    style ROBUST fill:#c8e6c9
    style FRAGILE fill:#ffcdd2
```

### Neomania: The Love of the New

Modern society's unhealthy obsession with novelty:

```mermaid
flowchart TB
    subgraph NEOMANIA["❌ Neomania"]
        NM1["New = Better"]
        NM2["Old = Outdated"]
        NM3["Must adopt latest"]
        NM4["Discard proven"]
    end

    subgraph LINDY_WISDOM["✅ Lindy Wisdom"]
        LW1["New = Unproven"]
        LW2["Old = Battle-tested"]
        LW3["Adopt cautiously"]
        LW4["Respect tradition"]
    end

    style NEOMANIA fill:#ffcdd2
    style LINDY_WISDOM fill:#c8e6c9
```

### Applications of Lindy

| Domain | Lindy Choice | Neomaniac Choice |
|--------|--------------|-----------------|
| **Books** | Classics | Latest bestseller |
| **Exercise** | Walking, lifting | Latest fitness fad |
| **Diet** | Traditional foods | New "superfoods" |
| **Technology** | Proven tools | Latest gadgets |
| **Ideas** | Ancient wisdom | New theories |

### The Via Negativa of Time

Time removes the fragile, leaving the antifragile:

```mermaid
flowchart TB
    PAST["Past: Many options"]

    PAST --> FILTER["Time's Filter<br/>(Via Negativa)"]

    FILTER -->|"Removes"| GONE["Fragile items<br/>(Forgotten)"]
    FILTER -->|"Keeps"| REMAIN["Antifragile items<br/>(Classics)"]

    style GONE fill:#ffcdd2
    style REMAIN fill:#c8e6c9
```

### Prophets and Futurism

Predicting the future through Lindy:

```mermaid
flowchart LR
    subgraph FUTURE_PRED["Lindy-Based Prediction"]
        FP1["What's old will likely stay"]
        FP2["What's new will likely go"]
        FP3["Core human needs persist"]
    end

    ACCURATE["More Accurate Than<br/>'Expert' Forecasts"]

    FUTURE_PRED --> ACCURATE

    style FUTURE_PRED fill:#c8e6c9
```

### Reading Strategy

The Lindy approach to reading:

```mermaid
flowchart TB
    subgraph READING["Lindy Reading Strategy"]
        R1["Read old books first"]
        R2["Classics have survived"]
        R3["New books: wait and see"]
        R4["If still relevant in 10 years, read then"]
    end

    WISDOM["Accumulated Wisdom"]

    READING --> WISDOM

    style READING fill:#c8e6c9
```

## Related Concepts

- [Lindy Effect](/concepts/lindy-effect/) - Full exploration
- [Via Negativa](/concepts/via-negativa/) - Subtraction over time
- [Antifragility](/concepts/antifragility/) - Gaining from time's tests

## Key Quotes

> "For the perishable, every additional day in its life translates into a shorter additional life expectancy. For the nonperishable, every additional day may imply a longer life expectancy."

> "Technology is at its best when it is invisible."

---

**Previous:** [Chapter 19: The Philosopher's Stone](/chapters/19-philosophers-stone/overview/)

**Next:** [Chapter 21: Medicine, Convexity, and Opacity](/chapters/21-medicine-convexity/overview/)
