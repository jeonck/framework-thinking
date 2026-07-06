---
title: TEI (Total Economic Impact)
weight: 6
---

# TEI
**Total Economic Impact**

## 1. Overview: A Methodology for Measuring IT Investment Value by Integrating Benefits, Flexibility, and Risk, TEI

```mermaid
flowchart LR
    A["One-dimensional IT investment<br/>evaluation focused on<br/>simple ROI/cost savings"] --"Integrated analysis<br/>of 4 components"--> B["Calculate the total economic<br/>impact — benefits, costs,<br/>flexibility, risk"] --"Objective basis to<br/>persuade stakeholders"--> C["Supports strategic<br/>IT investment decisions"]

    style A fill:#FFEBEE,stroke:#D32F2F,color:#000
    style B fill:#E3F2FD,stroke:#1976D2,color:#000
    style C fill:#E8F5E9,stroke:#388E3C,color:#000
```

**Definition**: An IT investment value-measurement framework developed by Forrester Research that includes **Flexibility** and **Risk** factors — which traditional ROI analysis tends to miss — and comprehensively measures the total economic impact and feasibility of an IT investment across four dimensions: **Benefits, Costs, Flexibility, and Risk**.

**Characteristics**:
 **(Interview-based empirical analysis)** Quantifies qualitative benefits through in-depth interviews with customers, users, and administrators.
 **(Risk-adjusted value)** Realistically calibrates benefits and costs by weighting uncertainty with probability.
 **(Independent third-party evaluation)** Used in the form of an **independent third-party evaluation report** that Forrester produces on commission from a specific vendor.

---

## 2. Core Structure of TEI

### A. The 4 Components of TEI

```mermaid
flowchart TD
    subgraph R1["　"]
        direction LR
        E1["Benefits<br/>Direct, indirect, and intangible<br/>value created by IT adoption<br/>Cost savings, productivity, revenue"]
        E2["Costs<br/>Initial investment, operations,<br/>transition — total cost of ownership<br/>Licensing, labor, training"]
    end
    subgraph R2["　"]
        direction LR
        E3["Flexibility<br/>Potential for future expansion/change<br/>Real-option value<br/>Growth, switch, abandon options"]
        E4["Risk<br/>Adjusting for uncertainty in<br/>benefit/cost estimates<br/>Weighted by probability of realization"]
    end

    style E1 fill:#E3F2FD,stroke:#1976D2,color:#000
    style E2 fill:#FFEBEE,stroke:#D32F2F,color:#000
    style E3 fill:#E8F5E9,stroke:#388E3C,color:#000
    style E4 fill:#FFF3E0,stroke:#F57C00,color:#000
    style R1 fill:none,stroke:none
    style R2 fill:none,stroke:none
```

**Detailed Analysis Content per Component**

| Component | Core Analysis Content | Calculation Method |
|---|---|---|
| **Benefits** | Monetizing cost savings, staff efficiency, revenue gains, reduced errors | Interview-based quantification + present-value discounting |
| **Costs** | Total cost of ownership across software, hardware, implementation, training, maintenance | Calculating 3-5 years of total cost of ownership |
| **Flexibility** | The real-option value of future expansion/investment opportunities | Black-Scholes or a simplified option model |
| **Risk** | Adjusting the uncertainty in benefit/cost estimates by probability | Triangular distribution or Monte Carlo simulation |

---

### B. Calculating and Using Total Economic Impact

```mermaid
flowchart LR
    S1["Design the interviews<br/>Identify stakeholders<br/>Draft key questions<br/>Establish the current-state baseline"]
    S2["Gather qualitative data<br/>Conduct in-depth interviews<br/>with executives, users, IT staff<br/>Surface benefits and issues"]
    S3["Quantify<br/>Convert interview results<br/>into figures and amounts<br/>Adjust with risk probability"]
    S4["Build the financial model<br/>Calculate NPV, ROI, PP<br/>Flexibility option value<br/>3-year cumulative impact"]
    S5["Write the report<br/>Document the TEI results<br/>Report to management<br/>Support the investment decision"]

    S1 --> S2 --> S3 --> S4 --> S5

    style S1 fill:#E3F2FD,stroke:#1976D2,color:#000
    style S2 fill:#F3E5F5,stroke:#7B1FA2,color:#000
    style S3 fill:#FFF3E0,stroke:#F57C00,color:#000
    style S4 fill:#FFEBEE,stroke:#D32F2F,color:#000
    style S5 fill:#E8F5E9,stroke:#388E3C,color:#000
```

**Example TEI Calculation — Adopting a Cloud Security Solution (3-Year Basis)**

| Category | Item | Before Risk Adjustment | After Risk Adjustment |
|---|---|---|---|
| **Benefits** | Reduced security-incident response cost | KRW 800M | KRW 640M (80% realization probability) |
| | IT operations efficiency | KRW 500M | KRW 400M (80% realization probability) |
| | Reduced compliance cost | KRW 300M | KRW 240M (80% realization probability) |
| **Total benefits** | | **KRW 1.6B** | **KRW 1.28B** |
| **Costs** | Licensing, implementation, operations (3 years) | -KRW 800M | -KRW 880M (110% of estimated cost incurred) |
| **Flexibility** | Value of the option to add modules later | — | +KRW 150M |
| **Net Present Value (NPV)** | | — | **KRW 550M** |
| **ROI** | | — | **69%** |
| **Payback period** | | — | **~17 months** |

**TEI vs. Traditional ROI Comparison**

| Comparison Item | Traditional ROI Analysis | TEI Methodology |
|---|---|---|
| **Scope of benefits** | Focused on direct cost savings | Includes direct, indirect, and intangible benefits |
| **Flexibility** | Not considered | Quantified as real-option value |
| **Risk** | Indirectly reflected in the discount rate | Reflected via explicit probability adjustment |
| **Data source** | Centered on financial data | Combines interviews with financial data |
| **Purpose of use** | Internal investment feasibility review | External third-party validation, vendor evaluation |

---

## 3. Expected Benefits and Practical Application of the TEI Methodology

| Category | Key Expected Benefit | Application & Practical Use |
|---|---|---|
| **Investment justification** | Proves the real value of an IT investment through integrated 4-factor analysis | Present a TEI report as the basis for investment approval to management/the board |
| **Vendor comparison** | Uses a Forrester TEI report as comparison material when selecting a solution | Request and compare independent TEI reports per vendor during RFP evaluation |
| **Making risk visible** | Prevents over-optimistic benefit estimates by adjusting uncertainty with probability | Build a conservative investment plan by stating benefit-realization probability explicitly |
| **Public procurement** | Supplements public-sector IT project feasibility with an independent third-party evaluation format | Use a TEI-style cost-benefit analysis to supplement a preliminary feasibility study |
