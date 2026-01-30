---
title: "Skin in the Game"
description: "The ethical requirement to bear the consequences of your decisions"
---

## Definition

**Skin in the Game** means having personal exposure to the consequences of your decisions. Those who make decisions should bear the downside risk, not just enjoy the upside benefits.

```mermaid
flowchart TB
    subgraph WITH_SKIN["✅ WITH Skin in the Game"]
        W1["Make decision"]
        W2["Bear consequences"]
        W3["Aligned incentives"]
        W4["Careful decisions"]
    end

    subgraph WITHOUT_SKIN["❌ WITHOUT Skin in the Game"]
        WO1["Make decision"]
        WO2["Others bear consequences"]
        WO3["Misaligned incentives"]
        WO4["Reckless decisions"]
    end

    style WITH_SKIN fill:#c8e6c9
    style WITHOUT_SKIN fill:#ffcdd2
```

## The Asymmetry Problem

The fundamental issue: upside without downside creates moral hazard.

```mermaid
flowchart TB
    DECISION["Decision Maker"]

    subgraph SYMMETRIC["Symmetric (Ethical)"]
        S1["Success: Gains"]
        S2["Failure: Losses"]
    end

    subgraph ASYMMETRIC["Asymmetric (Unethical)"]
        A1["Success: Gains"]
        A2["Failure: No losses"]
    end

    DECISION --> SYMMETRIC
    DECISION --> ASYMMETRIC

    style SYMMETRIC fill:#c8e6c9
    style ASYMMETRIC fill:#ffcdd2
```

## Types of Actors

```mermaid
flowchart TB
    subgraph HEROES["🦸 HEROES"]
        H1["Take risks for others"]
        H2["Personal downside"]
        H3["Collective benefit"]
        H4["e.g., Entrepreneurs, soldiers"]
    end

    subgraph CITIZENS["👤 CITIZENS"]
        C1["Take own risks"]
        C2["Bear own consequences"]
        C3["Self-reliant"]
        C4["e.g., Shopkeepers, artisans"]
    end

    subgraph VILLAINS["🦹 VILLAINS"]
        V1["Transfer risk to others"]
        V2["Keep upside"]
        V3["Others bear downside"]
        V4["e.g., Bad bankers, bureaucrats"]
    end

    style HEROES fill:#c8e6c9
    style CITIZENS fill:#fff9c4
    style VILLAINS fill:#ffcdd2
```

## Examples of Skin in the Game

| Domain | WITH Skin | WITHOUT Skin |
|--------|-----------|--------------|
| **Finance** | Trader using own money | Trader using others' money |
| **Medicine** | Doctor who'd take own advice | Doctor recommending to others |
| **Politics** | Leader who bears consequences | Official with immunity |
| **Advice** | Consultant who eats own cooking | Pundit with no track record |

## Hammurabi's Code

The ancient wisdom of skin in the game:

```mermaid
flowchart TB
    subgraph HAMMURABI["Hammurabi's Principle"]
        CODE["If builder's house collapses<br/>and kills the owner..."]
        CONSEQUENCE["...the builder shall be<br/>put to death"]
    end

    EFFECT["Effect: Builders<br/>build carefully"]

    HAMMURABI --> EFFECT

    style EFFECT fill:#c8e6c9
```

## Detecting Lack of Skin

Warning signs:

```mermaid
flowchart TB
    WARNING["Red Flags"]

    WARNING --> RF1["Tenured position"]
    WARNING --> RF2["'Too big to fail'"]
    WARNING --> RF3["No track record"]
    WARNING --> RF4["Paid for advice, not outcome"]
    WARNING --> RF5["Distance from consequences"]

    CAUTION["Be Very Skeptical"]

    RF1 --> CAUTION
    RF2 --> CAUTION
    RF3 --> CAUTION
    RF4 --> CAUTION
    RF5 --> CAUTION

    style WARNING fill:#fff9c4
    style CAUTION fill:#ffcdd2
```

## The Filter

Before trusting anyone, ask:

```mermaid
flowchart TB
    ADVICE["Advice/Recommendation"]

    Q1["Does advisor have<br/>skin in the game?"]

    ADVICE --> Q1

    Q1 -->|"Yes"| Q2["What do they lose<br/>if wrong?"]
    Q1 -->|"No"| REJECT["Be Very Skeptical"]

    Q2 -->|"Significant"| TRUST["Consider Trusting"]
    Q2 -->|"Nothing"| REJECT

    style TRUST fill:#c8e6c9
    style REJECT fill:#ffcdd2
```

## The Soul in the Game

Beyond just money—true skin in the game involves:

```mermaid
flowchart TB
    subgraph SOUL["Soul in the Game"]
        S1["Personal reputation"]
        S2["Moral standing"]
        S3["Future credibility"]
        S4["Self-respect"]
    end

    DEEPER["Deeper Than Money"]

    SOUL --> DEEPER

    style SOUL fill:#c8e6c9
```

## Applying to Your Life

Questions to ask:

1. **Giving advice**: Would you do this yourself?
2. **Taking advice**: Does the advisor bear consequences?
3. **Making decisions**: Who pays if you're wrong?
4. **Evaluating experts**: What's their track record?
5. **Building systems**: Who bears the risk?

## The Agency Problem

When decision-makers don't bear consequences:

```mermaid
flowchart TB
    AGENT["Agent (Manager, Bureaucrat)"]

    AGENT -->|"Success"| BONUS["Gets bonus/credit"]
    AGENT -->|"Failure"| BAILOUT["Others pay"]

    PRINCIPAL["Principal (Shareholder, Citizen)"]

    PRINCIPAL -->|"Success"| GAIN["Gains"]
    PRINCIPAL -->|"Failure"| LOSS["Bears loss"]

    style BONUS fill:#c8e6c9
    style BAILOUT fill:#ffcdd2
    style GAIN fill:#c8e6c9
    style LOSS fill:#ffcdd2
```

## Chapter References

- [Chapter 23: Skin in the Game](/chapters/23-skin-in-game/overview/) - Main chapter
- [Chapter 24: Ethics of a Profession](/chapters/24-ethics-profession/overview/) - Professional application
- [Chapter 4: What Kills Me...](/chapters/04-kills-me-others-stronger/overview/) - Layers and sacrifice

## Related Concepts

- [Optionality](/concepts/optionality/) - Options without responsibility
- [Iatrogenics](/concepts/iatrogenics/) - Harm without consequences
- [Via Negativa](/concepts/via-negativa/) - Avoiding harm to others

## Key Quotes

> "Never trust anyone who doesn't have skin in the game."

> "If you have the rewards, you must also get some of the risks, not let others bear them."

> "Bureaucracy is a construction designed to maximize the distance between a decision-maker and the risks of the decision."
