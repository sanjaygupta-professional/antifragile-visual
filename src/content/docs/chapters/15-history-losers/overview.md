---
title: "Chapter 15: History Written by Losers"
description: "How history is distorted by academics who credit theory over practice—the real drivers of progress"
---

## Overview

Contrary to the saying, history is often written by **losers**—those who weren't doing but were watching and theorizing. Academics take credit for progress that came from practitioners and tinkerers.

```mermaid
flowchart TB
    subgraph MAKERS["The Makers (Ignored)"]
        M1["Craftsmen"]
        M2["Tinkerers"]
        M3["Merchants"]
        M4["Practitioners"]
    end

    subgraph WRITERS["The Writers (Credited)"]
        W1["Academics"]
        W2["Historians"]
        W3["Theorists"]
        W4["Intellectuals"]
    end

    PROGRESS["Technological Progress"]

    MAKERS -->|"Actually create"| PROGRESS
    WRITERS -->|"Claim credit for"| PROGRESS

    style MAKERS fill:#c8e6c9
    style WRITERS fill:#ffcdd2
```

## Key Themes

### The Attribution Error

```mermaid
flowchart LR
    subgraph REALITY["What Happened"]
        R1["Tinkerer discovers X"]
        R2["X spreads through practice"]
        R3["Academic studies X"]
        R4["Academic writes about X"]
    end

    subgraph HISTORY["What's Recorded"]
        H1["Academic discovers X"]
        H2["X enters practice"]
    end

    REALITY -->|"Distorted into"| HISTORY

    style REALITY fill:#c8e6c9
    style HISTORY fill:#ffcdd2
```

### Survivorship Bias in Ideas

We only see the ideas that survived:

```mermaid
flowchart TB
    IDEAS["1000 Ideas<br/>(Tried)"]

    IDEAS --> SURVIVE["10 Work<br/>(Survive)"]
    IDEAS --> FAIL["990 Fail<br/>(Forgotten)"]

    SURVIVE --> THEORY["Academics:<br/>'Here's why these work'"]

    style SURVIVE fill:#c8e6c9
    style FAIL fill:#ffcdd2
    style THEORY fill:#fff9c4
```

### Examples of Misattribution

| Credit Given To | Actually Came From |
|-----------------|-------------------|
| Academic engineering | Practical mechanics |
| Food science | Grandma's recipes |
| Management theory | Successful managers |
| Economic theory | Market practitioners |
| Medical research | Folk medicine |

### The Green Lumber Fallacy

Named after a trader who made millions in "green lumber" without knowing what it was (freshly cut, not painted green):

```mermaid
flowchart TB
    subgraph FALLACY["The Fallacy"]
        F1["Think knowledge = success"]
        F2["Trader doesn't know green lumber"]
        F3["Must be bad trader?"]
    end

    subgraph REALITY["The Reality"]
        R1["Trader has market optionality"]
        R2["Doesn't need to know product"]
        R3["Actually very successful"]
    end

    style FALLACY fill:#ffcdd2
    style REALITY fill:#c8e6c9
```

### Types of Knowledge

| Type | Value in Practice |
|------|-------------------|
| **Narrative knowledge** | "Why things happen" — Often useless |
| **Practical knowledge** | "What works" — Highly valuable |
| **Optionality** | "Try and see" — Most valuable |

```mermaid
flowchart TB
    subgraph TYPES["Knowledge Types"]
        NARRATIVE["Narrative<br/>'Why the sun rises'"]
        PRACTICAL["Practical<br/>'When sun rises'"]
        TINKER["Optionality<br/>'Try morning vs evening'"]
    end

    SURVIVE["Survival/Success"]

    NARRATIVE -.->|"Indirect"| SURVIVE
    PRACTICAL -->|"Direct"| SURVIVE
    TINKER -->|"Best"| SURVIVE

    style NARRATIVE fill:#fff9c4
    style PRACTICAL fill:#c8e6c9
    style TINKER fill:#c8e6c9
```

### The University Myth

Universities may not create knowledge—they may just attract talent that would have created anyway:

```mermaid
flowchart TB
    TALENT["Talented People"]

    TALENT --> UNI["Go to university"]
    TALENT --> NOUNI["Don't go to university"]

    UNI --> SUCCESS1["Succeed"]
    NOUNI --> SUCCESS2["Also succeed"]

    UNI_CLAIM["University claims:<br/>'We created this success'"]

    SUCCESS1 --> UNI_CLAIM

    style UNI_CLAIM fill:#ffcdd2
```

## The Antischolar

The ideal is the **antischolar**:
- Practices first, theorizes (maybe) later
- Values what works over why it works
- Has skin in the game
- Doesn't need validation from academy

## Related Concepts

- [Lindy Effect](/concepts/lindy-effect/) - Time-tested knowledge
- [Optionality](/concepts/optionality/) - Knowledge substitute

## Key Quotes

> "History is the archive of the winners, but not of the real winners."

> "The payoff, what happens, is much more important than what one thinks will happen."

---

**Previous:** [Chapter 14: When Two Things Are Not the Same](/chapters/14-same-thing/overview/)

**Next:** [Chapter 16: A Lesson in Disorder](/chapters/16-lesson-disorder/overview/)
