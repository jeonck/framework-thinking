---
title: Pareto Principle
weight: 8
---

# Pareto Principle
**The 80-20 Rule — A Few Causes Dominate Most Effects**

## 1. Overview of the Pareto Principle: A Prioritization Principle Based on the 80:20 Imbalance

```mermaid
flowchart LR
    A["Allocating resources<br/>equally across all causes<br/>yields low improvement efficiency"] --"Focused analysis & improvement<br/>on the top 20% of causes"--> B["Select the<br/>vital few priorities"] --"Concentrate resources<br/>for 80% of the effect"--> C["Maximum quality improvement<br/>at minimum cost"]

    style A fill:#FFEBEE,stroke:#D32F2F,color:#000
    style B fill:#E3F2FD,stroke:#1976D2,color:#000
    style C fill:#E8F5E9,stroke:#388E3C,color:#000
```

**Definition**: A principle discovered by the Italian economist Vilfredo Pareto stating that **80% of all effects arise from 20% of all causes** — an imbalanced distribution. In quality management, it is used to prioritize improvement based on the fact that a small number of key defect causes account for the majority of all defects.

**Characteristics**:
**(Vital Few vs. Useful Many**) Identifies and focuses on the small number of factors that matter most within the whole.
**(Pareto chart**) Uses a Pareto chart (bar chart plus cumulative line chart) to **visually rank** the impact of each cause.
**(Linked with other quality tools**) A core analysis tool in Six Sigma DMAIC, ISO 9001, and TQM — used together with the Fishbone Diagram and 5-Why.

---

## 2. Core Structure of the Pareto Principle

### a. Principle and Application of the 80/20 Rule

```mermaid
flowchart TD
    subgraph R1["​"]
        direction LR
        P1["Quality management<br/>The top 20% of defect causes<br/>account for 80% of all defects<br/>focus on eliminating key defects"]
        P2["IT systems<br/>The top 20% of features<br/>account for 80% of usage<br/>prioritize optimizing key features"]
    end
    subgraph R2["​"]
        direction LR
        P3["Security threats<br/>The top 20% of vulnerabilities<br/>cause 80% of breaches<br/>focus on the OWASP Top 10"]
        P4["Business<br/>The top 20% of customers<br/>contribute 80% of revenue<br/>focus management on key customers"]
    end

    style P1 fill:#E3F2FD,stroke:#1976D2,color:#000
    style P2 fill:#F3E5F5,stroke:#7B1FA2,color:#000
    style P3 fill:#FFEBEE,stroke:#D32F2F,color:#000
    style P4 fill:#E8F5E9,stroke:#388E3C,color:#000
    style R1 fill:none,stroke:none
    style R2 fill:none,stroke:none
```

**Application Areas of the Pareto Principle**

| Domain | 80% Effect | 20% Cause | Focus Strategy |
|---|---|---|---|
| **SW quality** | 80% of all bugs | Top 20% of defect types | Concentrate code review on key defect types |
| **IT security** | 80% of security incidents | Top 20% of vulnerabilities | Prioritize patching the OWASP Top 10 and high-risk vulnerabilities |
| **System performance** | 80% of response latency | Top 20% of queries/APIs | Optimize slow queries, focus on caching |
| **Customer support** | 80% of tickets | Top 20% of inquiry types | Resolve repetitive inquiries in bulk with FAQs and automation |
| **Project management** | 80% of risk | Top 20% of risk factors | Concentrate monitoring and response on top-priority risks |

---

### b. Building a Pareto Chart and Applying It to Quality Improvement

```mermaid
flowchart LR
    S1["1. Collect data<br/>Gather occurrence frequency<br/>by defect type<br/>define measurement period"]
    S2["2. Sort by frequency<br/>Sort in descending order<br/>calculate cumulative percentage<br/>mark the 80% line"]
    S3["3. Build the chart<br/>Bars: frequency/count<br/>Line: cumulative percentage<br/>80% cutoff line"]
    S4["4. Identify key causes<br/>Items within<br/>the cumulative 80% = Vital Few<br/>priority improvement targets"]
    S5["5. Execute improvement<br/>Root-cause analysis with<br/>Fishbone / 5-Why<br/>re-measure after improvement"]

    S1 --> S2 --> S3 --> S4 --> S5
    S5 -->|"Repeat after<br/>verifying effect"| S1

    style S1 fill:#E3F2FD,stroke:#1976D2,color:#000
    style S2 fill:#F3E5F5,stroke:#7B1FA2,color:#000
    style S3 fill:#FFF3E0,stroke:#F57C00,color:#000
    style S4 fill:#FFEBEE,stroke:#D32F2F,color:#000
    style S5 fill:#E8F5E9,stroke:#388E3C,color:#000
```

**Components of a Pareto Chart**

| Component | Description | How to Interpret |
|---|---|---|
| **X-axis (cause categories**) | Defect types, causes, or items arranged in descending order of frequency | The leftmost items are the highest-frequency key causes |
| **Left Y-axis (frequency**) | The count or ratio of occurrences for each cause | Bar height shows individual contribution |
| **Right Y-axis (cumulative %**) | The cumulative ratio from left to right (0%→100%) | The steeper the line's slope, the more critical the item |
| **80% reference line** | A horizontal line at the 80% cumulative point | Everything to the left of the line = Vital Few (focus targets) |

**Example Pareto Analysis of Software Defects**

| Rank | Defect Type | Occurrences | Ratio | Cumulative Ratio |
|---|---|---|---|---|
| 1 | Insufficient input validation | 45 | 36% | 36% |
| 2 | Null pointer reference error | 28 | 22% | 58% |
| 3 | Missing exception handling | 18 | 14% | **72%** |
| 4 | Concurrency handling error | 12 | 10% | 82% |
| 5 | Other | 22 | 18% | 100% |
| **→ Vital Few (ranks 1–3**) | **Top 3 defect types** | **91** | **72%** | **priority improvement target** |

---

## 3. Expected Benefits and Application of the Pareto Principle

| Category | Expected Benefits | Application and Practical Use |
|---|---|---|
| **Resource concentration** | Concentrates limited resources on the areas with maximum impact | Prioritize sprint resources to resolve the top 20% of defect types |
| **Quality improvement efficiency** | Resolves 80% of overall defects by eliminating key causes | Identify and eliminate recurring patterns through monthly defect Pareto analysis |
| **Basis for decisions** | Provides clear, data-driven prioritization | Apply Pareto analysis of vulnerability severity when prioritizing security patches |
| **Linked with Six Sigma** | Combined with Fishbone and 5-Why in the Analyze phase of DMAIC | Narrow down key causes with Pareto, then perform deep root-cause analysis with Fishbone |
