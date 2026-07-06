---
title: Real Options Analysis
weight: 8
---

# Real Options Analysis
**An investment evaluation method that reflects the value of managerial flexibility under uncertainty**

## 1. Overview: An Uncertainty-Aware Investment Evaluation Method That Quantifies Managerial Flexibility as a Financial Option, Real Options Analysis

```mermaid
flowchart LR
    A["NPV/DCF limitations —<br/>cannot reflect the value<br/>of uncertainty or flexibility"] --"Quantify managerial<br/>flexibility as option value"--> B["Real option value<br/>= NPV + flexibility premium"] --"Make the optimal investment<br/>decision under uncertainty"--> C["Prevent under/over-investment,<br/>maximize strategic value"]

    style A fill:#FFEBEE,stroke:#D32F2F,color:#000
    style B fill:#E3F2FD,stroke:#1976D2,color:#000
    style C fill:#E8F5E9,stroke:#388E3C,color:#000
```

**Definition**: A framework that applies financial option theory to real-asset investment decisions. In highly uncertain environments, it quantifies as option value the **managerial flexibility** — to expand, contract, defer, or abandon — that management holds, supplementing the strategic value of investment opportunities that traditional NPV/DCF tends to undervalue.

**Characteristics**:
 **(Real option value = base NPV + flexibility option value**) — the greater the uncertainty, the greater the option value.
 **(Supplements NPV**) Even when traditional NPV is negative, including option value can establish investment feasibility.
 **(Applied to IT investment**) Especially useful for **highly uncertain IT investment** decisions such as cloud migration, AI adoption, and digital transformation.

---

## 2. Core Structure of Real Options Analysis

### A. Types of Real Options and Their Valuation

```mermaid
flowchart TD
    subgraph R1["　"]
        direction LR
        O1["Option to Expand<br/>Option to Expand<br/>The right to scale up<br/>investment if it succeeds"]
        O2["Option to Contract<br/>Option to Contract<br/>The right to scale down<br/>the business if it underperforms"]
        O3["Option to Defer<br/>Option to Defer<br/>The right to decide investment<br/>timing after uncertainty resolves"]
    end
    subgraph R2["　"]
        direction LR
        O4["Option to Abandon<br/>Option to Abandon<br/>The right to sell assets<br/>after discontinuing the business"]
        O5["Option to Switch<br/>Option to Switch<br/>The right to flexibly switch<br/>production method or product"]
        O6["Growth Option<br/>Growth Option<br/>The right that a current investment<br/>opens up future opportunities"]
    end

    style O1 fill:#E3F2FD,stroke:#1976D2,color:#000
    style O2 fill:#F3E5F5,stroke:#7B1FA2,color:#000
    style O3 fill:#FFF3E0,stroke:#F57C00,color:#000
    style O4 fill:#FFEBEE,stroke:#D32F2F,color:#000
    style O5 fill:#E8F5E9,stroke:#388E3C,color:#000
    style O6 fill:#E0F2F1,stroke:#00796B,color:#000
    style R1 fill:none,stroke:none
    style R2 fill:none,stroke:none
```

**Determinants of Real Option Value (by analogy to Black-Scholes**)

| Financial Option Variable | Real-Option Equivalent | Relationship to Option Value |
|---|---|---|
| **Underlying asset price (S**) | Present value of the investment asset's cash flows | Higher → greater option value |
| **Strike price (K**) | The cost required to execute the investment | Lower → greater option value |
| **Time to maturity (T**) | The period over which the decision can be deferred | Longer → greater option value |
| **Volatility (σ**) | Uncertainty/volatility of future cash flows | Higher → greater option value |
| **Risk-free rate (r**) | The market interest rate | Higher → greater call-option value |

---

### B. Applying This to IT Investment Decisions

```mermaid
flowchart LR
    subgraph PHASE1["Stage 1: MVP investment"]
        direction TB
        P1["Build minimum functionality<br/>Small-scale pilot<br/>High uncertainty"]
    end

    subgraph PHASE2["Stage 2: Observe outcomes"]
        direction TB
        P2a["Success scenario<br/>Positive market response"]
        P2b["Failure scenario<br/>Negative market response"]
    end

    subgraph PHASE3["Stage 3: Exercise the option"]
        direction TB
        P3a["Exercise the expansion option<br/>Execute the full-scale investment"]
        P3b["Exercise the abandonment option<br/>Stop after minimizing loss"]
    end

    PHASE1 --> PHASE2
    P2a --> P3a
    P2b --> P3b

    style PHASE1 fill:#E3F2FD,stroke:#1976D2,color:#1E3A5F
    style P2a    fill:#E8F5E9,stroke:#388E3C,color:#000
    style P2b    fill:#FFEBEE,stroke:#D32F2F,color:#000
    style P3a    fill:#1E3A5F,stroke:#1E3A5F,color:#fff
    style P3b    fill:#f5f5f5,stroke:#ccc,color:#555
```

**Real Options Applied to IT Investment Scenarios**

| IT Investment Scenario | Option Type | Real-Options Thinking Applied |
|---|---|---|
| **Cloud migration** | Expand/contract options | Migrate a small workload first, then expand or scale back the migration scope based on results |
| **AI/ML adoption** | Defer/growth options | Invest at the optimal time after observing technology maturity; building a data pipeline is a future AI option |
| **Digital transformation** | Growth/switch options | Validate a digital service with an MVP, then scale; keep the flexibility to switch between on-premises and cloud |
| **Open-source adoption** | Switch/abandon options | Adopt open source instead of commercial software to gain flexibility and avoid vendor lock-in |
| **Platform investment** | Growth option | Building platform infrastructure opens the door to launching various future services |

**Traditional NPV vs. Real Options Comparison**

| Comparison Item | Traditional NPV/DCF | Real Options Analysis |
|---|---|---|
| **Handling uncertainty** | Penalizes uncertainty with a higher discount rate | Treats uncertainty as a source of option value |
| **Managerial flexibility** | Not considered (assumes a passive investment) | Explicitly reflected as a core value driver |
| **Investment decision** | Invest if NPV > 0, reject if negative | Invest if NPV + option value > 0 |
| **As uncertainty rises** | Investment value falls | Option value rises — investment value rises |
| **Suitable situations** | Stable, predictable cash flows | Highly uncertain investments with built-in flexibility |

---

## 3. Expected Benefits and Practical Application of Real Options Analysis

| Category | Key Expected Benefit | Application & Practical Use |
|---|---|---|
| **Preventing underinvestment** | Establishes feasibility even with negative NPV once strategic flexibility value is included | State growth-option value explicitly in the business case for cloud/AI adoption proposals |
| **Designing staged investment** | Minimizes risk through staged investment: MVP → validate → scale | Design a digital transformation roadmap as a real-options decision tree |
| **Leveraging uncertainty** | Reinterprets uncertainty as a source of flexibility rather than pure risk | Use as a decision framework for fast-moving AI/cloud investments |
| **Executive communication** | Persuades with numbers on the value of strategic flexibility | Report in the form "including option value of KRW X, total investment value is positive" |
