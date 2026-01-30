---
title: "Chapter 23: Skin in the Game: Antifragility and Optionality at the Expense of Others"
description: "The ethical core of antifragility—you should bear the consequences of your actions"
---

## Overview

Book VII presents the ethical dimension of antifragility: **skin in the game**. The most dangerous people are those who gain antifragility at others' expense—they have options without consequences.

```mermaid
flowchart TB
    subgraph ETHICAL["✅ Ethical Position"]
        E1["Bear your own risks"]
        E2["Pay for your mistakes"]
        E3["Antifragile from own actions"]
    end

    subgraph UNETHICAL["❌ Unethical Position"]
        U1["Transfer risks to others"]
        U2["Others pay for your mistakes"]
        U3["Antifragile at others' expense"]
    end

    style ETHICAL fill:#c8e6c9
    style UNETHICAL fill:#ffcdd2
```

## Key Themes

### What is Skin in the Game?

Having skin in the game means bearing the consequences of your decisions:

```mermaid
flowchart TB
    DECISION["Make Decision"]

    subgraph WITH_SKIN["With Skin in the Game"]
        W1["Good outcome: You benefit"]
        W2["Bad outcome: You suffer"]
        W3["Aligned incentives"]
    end

    subgraph WITHOUT_SKIN["Without Skin in the Game"]
        WO1["Good outcome: You benefit"]
        WO2["Bad outcome: Others suffer"]
        WO3["Misaligned incentives"]
    end

    DECISION --> WITH_SKIN
    DECISION --> WITHOUT_SKIN

    style WITH_SKIN fill:#c8e6c9
    style WITHOUT_SKIN fill:#ffcdd2
```

### The Agency Problem

When decision-makers don't bear consequences:

| Role | Upside | Downside | Problem |
|------|--------|----------|---------|
| **Banker** | Bonuses | Bailouts | Others pay |
| **Pundit** | Fame if right | No cost if wrong | No accountability |
| **Consultant** | Fees | Client bears risk | Misaligned |
| **Bureaucrat** | Power | No consequences | Careless decisions |

```mermaid
flowchart TB
    AGENT["Agent (No Skin)"]

    AGENT -->|"Success"| BONUS["Agent Gets Bonus"]
    AGENT -->|"Failure"| BAILOUT["Others Pay Cost"]

    PRINCIPAL["Principal (Has Skin)"]

    PRINCIPAL -->|"Success"| GAIN["Principal Gains"]
    PRINCIPAL -->|"Failure"| LOSS["Principal Loses"]

    style BONUS fill:#c8e6c9
    style BAILOUT fill:#ffcdd2
    style GAIN fill:#c8e6c9
    style LOSS fill:#ffcdd2
```

### Hammurabi's Code

Ancient wisdom on skin in the game:

> *"If a builder builds a house and the house collapses and kills the owner, the builder shall be put to death."*

```mermaid
flowchart LR
    subgraph HAMMURABI["Hammurabi's Principle"]
        H1["Builder builds house"]
        H2["House collapses"]
        H3["Builder dies"]
    end

    EFFECT["Effect: Builders<br/>build carefully"]

    HAMMURABI --> EFFECT

    style EFFECT fill:#c8e6c9
```

### The Triad of Opacity

Three types of people based on skin in the game:

```mermaid
flowchart TB
    subgraph TRIAD_SKIN["Triad of Skin in the Game"]
        HERO["🦸 HEROES<br/><br/>Take risk for others<br/>Antifragile for collective<br/>e.g., Soldiers, entrepreneurs"]
        CITIZEN["👤 CITIZENS<br/><br/>Bear own risk<br/>Robust/antifragile for self<br/>e.g., Shopkeepers"]
        VILLAIN["🦹 VILLAINS<br/><br/>Transfer risk to others<br/>Antifragile at others' expense<br/>e.g., Bad bankers, bureaucrats"]
    end

    style HERO fill:#c8e6c9
    style CITIZEN fill:#fff9c4
    style VILLAIN fill:#ffcdd2
```

### Detecting Lack of Skin

Red flags for missing skin in the game:

```mermaid
flowchart TB
    WARNING["Warning Signs"]

    WARNING --> TENURE["Tenured/Protected position"]
    WARNING --> BAILOUT2["Too big to fail"]
    WARNING --> COMPLEXITY["Hidden complexity"]
    WARNING --> DISTANCE["Distance from consequences"]
    WARNING --> DELAY["Delayed consequences"]

    FRAGILITY["Creates Systemic Fragility"]

    TENURE --> FRAGILITY
    BAILOUT2 --> FRAGILITY
    COMPLEXITY --> FRAGILITY
    DISTANCE --> FRAGILITY
    DELAY --> FRAGILITY

    style WARNING fill:#fff9c4
    style FRAGILITY fill:#ffcdd2
```

### The Silver Rule

The ethical via negativa:

```mermaid
flowchart LR
    subgraph GOLDEN["Golden Rule"]
        G["Do unto others as<br/>you would have them do"]
    end

    subgraph SILVER["Silver Rule (Better)"]
        S["Do NOT do unto others<br/>what you would not want done"]
    end

    SILVER -->|"More robust"| ETHICS["Ethical Behavior"]

    style GOLDEN fill:#fff9c4
    style SILVER fill:#c8e6c9
```

### Skin in the Game Filter

For any advice or policy, ask:

```mermaid
flowchart TB
    ADVICE["Advice/Policy"]

    QUESTION["Does the advisor<br/>have skin in the game?"]

    ADVICE --> QUESTION

    QUESTION -->|"Yes"| CONSIDER["Consider Seriously"]
    QUESTION -->|"No"| SKEPTICAL["Be Very Skeptical"]

    style CONSIDER fill:#c8e6c9
    style SKEPTICAL fill:#ffcdd2
```

## Related Concepts

- [Skin in the Game](/concepts/skin-in-game/) - Full exploration
- [Optionality](/concepts/optionality/) - Options without responsibility
- [Iatrogenics](/concepts/iatrogenics/) - Harm without skin

## Key Quotes

> "Never trust anyone who doesn't have skin in the game."

> "Bureaucracy is a construction designed to maximize the distance between a decision-maker and the risks of the decision."

> "If you have the rewards, you must also get some of the risks, not let others bear them."

---

**Previous:** [Chapter 22: To Live Long...](/chapters/22-live-long/overview/)

**Next:** [Chapter 24: Fitting Ethics to a Profession](/chapters/24-ethics-profession/overview/)
