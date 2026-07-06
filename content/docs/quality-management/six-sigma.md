---
title: Six Sigma
weight: 4
---

# Six Sigma
**Six Sigma & DMAIC Methodology**

## 1. Overview of Six Sigma: A Quality Innovation Aimed at Zero Defects
```mermaid
flowchart LR
    A["Experience/intuition-driven management"] -- "Shift to data-driven, scientific improvement" --> B["Six Sigma system"]
```
**Definition**: A data-driven quality improvement methodology that aims to minimize variation in every process to achieve a defect rate of 3.4 or fewer per million opportunities (3.4 DPMO).

**Characteristics**:
**(Statistical analysis)** Scientifically analyzes quality problems and precisely identifies causes using data and statistical tools (DMAIC).
**(CTQ-centered)** Sets the direction of improvement by defining Critical To Quality (CTQ) requirements from the customer's perspective.
**(Belt system)** Systematically builds execution capability across the organization by developing Six Sigma experts through the GB/BB/MBB belt system.

---

## 2. Six Sigma Methodology and Core Tools

### a. Improvement Process (the DMAIC Model — an Evolutionary View)

```mermaid
flowchart LR
    subgraph A["Experience-driven management"]
        A1["Quality with inherent variation<br/>(reactive response)"]
    end

    subgraph TRANS["Evolution"]
        direction TB
        T1["Data/statistics-based analysis"]
        T2["DMAIC methodology"]
    end

    subgraph B["Scientific quality innovation"]
        B1["Six Sigma zero-defect orientation<br/>(3.4 DPMO)"]
    end

    A -- "Minimize quality variation" --> TRANS
    TRANS --> B
```

| Phase | Key Activities | Key Tools |
|---|---|---|
| **Define** | Write the project charter, establish customer requirements (VOC) | SIPOC, CTQ tree, Pareto chart |
| **Measure** | Plan data collection, analyze process capability (Cp/Cpk) | Histogram, run chart, gauge R&R |
| **Analyze** | Formulate and validate data-driven hypotheses | Correlation analysis, regression analysis, Ishikawa diagram |
| **Improve** | Derive solutions, run simulations and pilot tests | DOE (design of experiments), FMEA |
| **Control** | Standardize, document, monitor performance, and transition | SPC (statistical process control), control charts |

---

### b. Six Sigma Organization and Competency System (Belts)

```mermaid
flowchart TD
  SixSigmaBelts["Six Sigma Organization"] --> Champion["Champion"]
  Champion --> Role1["Sponsors execution and allocates resources"]
  SixSigmaBelts --> MasterBlackBelt["Master Black Belt"]
  MasterBlackBelt --> Role2["Sets strategy, trains, and coaches"]
  SixSigmaBelts --> BlackBelt["Black Belt"]
  BlackBelt --> Role3["Full-time innovation leader, drives projects"]
  SixSigmaBelts --> GreenBelt["Green Belt"]
  GreenBelt --> Role4["Runs small projects alongside regular duties"]
  SixSigmaBelts --> YellowWhiteBelt["Yellow/White Belt"]
  YellowWhiteBelt --> Role5["Understands basic concepts and provides support"]
```

---

## 3. Expected Benefits and Practical Application of Six Sigma

| Category | Expected Benefits | Application and Practical Use |
|---|---|---|
| **Cost reduction** | Dramatic reduction in cost of poor quality (COPQ) | Reduces manufacturing/service cost by lowering defect rates and minimizing rework |
| **Process optimization** | Increased predictability by eliminating variation | Standardizes processes and removes subjective judgment through quantitative, data-driven analysis |
| **Customer satisfaction** | Improved satisfaction of Critical To Quality (CTQ) elements | Maximizes business value by improving metrics directly tied to customer requirements |
| **Cultural spread** | Establishes a scientific, logical problem-solving culture | Develops talent through the belt system and improves organization-wide data literacy |
