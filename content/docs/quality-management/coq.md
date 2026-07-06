---
title: Cost of Quality (CoQ)
weight: 6
---

# Cost of Quality (CoQ)
**Cost of Quality**

## 1. Overview of CoQ: Finding the Optimal Balance Between Quality Investment and Failure Cost

```mermaid
flowchart LR
    A["Expand control costs<br/>(prevention & appraisal)"] --"Suppress defect occurrence"--> B["Reduce failure costs<br/>(internal & external)"] --"Reach the balance point"--> C["Minimize<br/>total cost of quality"]

    style A fill:#E3F2FD,stroke:#1976D2,color:#000
    style B fill:#FFF3E0,stroke:#F57C00,color:#000
    style C fill:#E8F5E9,stroke:#388E3C,color:#000
```

**Definition**: A quality management analysis model that systematically classifies and quantifies all costs incurred to ensure product/service quality (control costs) alongside the losses caused by quality failures (failure costs), with the goal of minimizing total cost of quality.

**Characteristics**:
**(Dual classification)** Divides cost of quality into control costs (prevention and appraisal) and failure costs (internal and external).
**(Trade-off relationship)** As prevention investment increases, failure costs decrease — a trade-off relationship.
**(Optimal point derivation)** Provides the basis for deriving the Optimal Quality Point at which total cost of quality is minimized.

---

## 2. Structure and Analysis Model of Cost of Quality

### a. Control Costs — Prevention and Appraisal

```mermaid
flowchart LR
    subgraph CTRL["Control Costs"]
        PRE["Prevention Cost<br/>Quality planning, design review,<br/>process control, training"]
        APP["Appraisal Cost<br/>Inspection, testing,<br/>test equipment calibration, audits"]
    end

    style PRE fill:#E3F2FD,stroke:#1976D2
    style APP fill:#E8F5E9,stroke:#388E3C
```

| Category | Description | Key Items |
|---|---|---|
| **Prevention Cost** | Cost invested in advance to prevent defects from occurring | Quality planning, supplier evaluation, preventive maintenance, employee training |
| **Appraisal Cost** | Verification cost to confirm requirements are met | Incoming inspection, in-process inspection, finished-product testing, certification audits |

---

### b. Failure Costs — Internal and External

```mermaid
flowchart LR
    subgraph FAIL["Failure Costs"]
        INT["Internal Failure Cost<br/>Found before shipment<br/>Scrap, rework, re-inspection"]
        EXT["External Failure Cost<br/>Found after delivery to customer<br/>Returns, service, recalls, compensation"]
    end

    style INT fill:#FFF3E0,stroke:#F57C00
    style EXT fill:#FFEBEE,stroke:#D32F2F
```

| Category | Description | Key Items |
|---|---|---|
| **Internal Failure** | Cost of handling defects found before delivery to the customer | Scrapping defective products, rework, re-inspection, design changes |
| **External Failure** | Cost of handling defects found after delivery to the customer | Returns processing, warranty repairs, recalls, customer compensation, brand damage |

---

## 3. Expected Benefits and Application of Cost of Quality Analysis

| Category | Expected Benefits | Application and Practical Use |
|---|---|---|
| **Cost optimization** | Minimize total cost of quality | ROI analysis of reducing failure costs by increasing prevention/appraisal investment |
| **Investment justification** | A means of persuading management | Provides grounds for investment approval by making the financial value of quality activities visible |
| **Process improvement** | Eliminate root causes of defects | Identify key improvement initiatives through analysis of internal failure cost items |
| **Strategic management** | Achieve a quality-cost balance | Build enterprise-wide quality management systems in conjunction with Six Sigma and TQM |
