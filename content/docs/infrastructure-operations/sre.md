---
title: SRE (Site Reliability Engineering)
weight: 2
---

# SRE (Site Reliability Engineering)
**Site Reliability Engineering**

## 1. Overview of SRE: Treating Operations as a Software Problem

```mermaid
flowchart LR
    A["Manual system operations"] -- "Shift to software-engineering-driven operations" --> B["SRE (Site Reliability Engineering)"]
```

**Definition**: A concept pioneered at Google that applies software engineering methodologies to system operations in order to maximize the reliability of large-scale services.

**Characteristics**:
**(A concrete implementation of DevOps**) SRE is Google's concrete engineering implementation of the DevOps philosophy.
**(Error budgets**) Quantifies the amount of acceptable failure through an Error Budget, balancing development velocity with stability.
**(Automation-focused**) Automates repetitive operational work (Toil) so engineers can focus on higher-value work.

---

## 2. Core SRE Metrics and the Error Budget Mechanism

### a. The Three Key Reliability Metrics (SLI / SLO / SLA)

```mermaid
flowchart LR
    A["Traditional operations<br/>(Manual Ops)"] -->|"Challenges<br/>(rising toil, operational load)"| B{"Transformation mechanism"}
    B -->|"Data-driven"| C["SLI/SLO measurement<br/>(availability/latency)"]
    B -->|"Engineering"| D["Error budget management<br/>(balancing stability and speed)"]

    C --> E["Maximize service reliability<br/>(Reliability)"]
    D --> E
```

| Metric | Definition | Example |
|---|---|---|
| **SLI** | Service Level Indicator (an actual measured value) | Successful requests / total requests |
| **SLO** | Service Level Objective (an internal team target) | 99.9%+ availability, response time under 200ms |
| **SLA** | Service Level Agreement (a contract with the customer) | Legal/financial commitments such as refunds if the SLO is not met |

---

### b. Error Budgets and Operating Principles

```mermaid
flowchart TD
    subgraph R1["　"]
        direction LR
        G1["Error Budget<br/>100% - SLO<br/>The acceptable range of failure"]
        G2["Minimizing toil<br/>(Toil)<br/>Automate repetitive manual work<br/>Apply the 50% rule"]
    end
    subgraph R2["　"]
        direction LR
        G3["Distributed system design<br/>Fault isolation, self-recovery<br/>Self-healing capability"]
        G4["Post-mortems<br/>Blameless incident analysis<br/>Share prevention measures"]
    end

    style G1 fill:#E3F2FD,stroke:#1976D2,color:#000
    style G2 fill:#F3E5F5,stroke:#7B1FA2,color:#000
    style G3 fill:#FFF3E0,stroke:#F57C00,color:#000
    style G4 fill:#E8F5E9,stroke:#388E3C,color:#000
    style R1 fill:none,stroke:none
    style R2 fill:none,stroke:none
```

| Principle | Detailed Description | Notes |
|---|---|---|
| **Error budget** | Provides a quantitative trade-off between stability and innovation speed | Stability takes priority once the budget is exhausted |
| **Automation** | Solves operational work through software to achieve scalability | Operations performed through code |
| **Observability** | System transparency through metrics, logs, and tracing | Achieving observability |

---

## 3. Expected Benefits and Strategy for Adopting SRE

| Category | Expected Benefits | Application and Practical Use |
|---|---|---|
| **Reliability** | Quantitative, metric-based service quality management | Set SLOs appropriate to each service and build real-time monitoring |
| **Cross-team alignment** | Resolves conflict between development and operations teams | Share the error budget to reach shared agreement on deployment speed and stability |
| **Operational efficiency** | Shifts operations toward an engineering-centered model | Automate repetitive work (Toil) to expand the share of creative engineering work |
