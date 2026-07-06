---
title: ROI / TCO
weight: 2
---

# ROI / TCO
**Return on Investment & Total Cost of Ownership**

## 1. Overview: The Core of IT Investment Efficiency Analysis, ROI and TCO

```mermaid
flowchart LR
    A["Fragmented cost tracking"] -- "Transition to quantitative<br/>value and total-cost analysis" --> B["ROI / TCO analysis"]
```
**Definition**:
- **ROI**: A profitability metric expressing the ratio of gains to the cost invested.
- **TCO**: The sum of all direct and indirect costs an asset incurs from acquisition through disposal.

**Characteristics**:
 **(TCO covers total cost)** Comprehensively calculates the full cost of ownership, beyond the initial purchase price, including operations, maintenance, and disposal.
 **(ROI measures investment return)** Proves the economic justification of an IT project numerically via the benefit-to-investment ratio (ROI).
 **(Combined analysis)** Analyzing TCO (minimizing cost) and ROI (maximizing value) together supports balanced investment decisions.

---

## 2. How ROI and TCO Are Calculated, and the Analysis Framework

### A. Components of TCO (Direct & Indirect Costs)

```mermaid
flowchart TD
    subgraph TCO["Total Cost of Ownership (TCO)"]
        DC["Direct Costs<br/>Hardware/software acquisition<br/>operations labor, telecom"]
        IC["Indirect Costs<br/>Downtime loss, training<br/>user support, security incident cost"]
    end

    DC --- IC

    style DC fill:#E3F2FD,stroke:#1976D2
    style IC fill:#FFEBEE,stroke:#D32F2F
```

| Category | Key Items | Notes |
|---|---|---|
| **Direct costs** | Server/PC purchase, SW licenses, network build-out, maintenance fees | Visible costs |
| **Indirect costs** | User training, technical support, unplanned downtime losses | Hidden costs |

---

### B. Calculating ROI and Investment Feasibility Metrics

```mermaid
flowchart TD
  IT["IT Investment Analysis"] --> Profit["Profitability Metrics"]
  Profit --> ROIReturnonInvestment["ROI (Return on Investment)"]
  Profit --> NPVNetPresentValue["NPV (Net Present Value)"]
  Profit --> IRRInternalRateofReturn["IRR (Internal Rate of Return)"]
  IT --> Time["Time Metrics"]
  Time --> PPPaybackPeriod["PP (Payback Period)"]
  IT --> Cost["Cost Metrics"]
  Cost --> TCOTotalCostofOwnership["TCO (Total Cost of Ownership)"]
```

| Metric | Formula / Meaning | Decision Criterion |
|---|---|---|
| **ROI** | (total benefit - total cost) / total cost × 100 | Higher is better |
| **PP** (Payback Period) | Time required to recover the principal invested | Shorter is better |
| **NPV** (Net Present Value) | PV of cash inflows - PV of cash outflows | Invest if greater than 0 |
| **IRR** (Internal Rate of Return) | The discount rate that makes NPV zero | Invest if greater than the cost of capital |

---

## 3. Applications and Limitations of ROI / TCO Analysis

| Category | Key Application | Considerations in Practice |
|---|---|---|
| **Decision-making** | Approving new IT projects | Prioritize investment and secure budget based on quantitative data |
| **Cost management** | Identifying hidden operating costs | Compare TCO of cloud vs. on-premises during migration |
| **Overcoming limitations** | Reflecting qualitative value | Must also account for intangible benefits such as strategic alignment and brand value |
