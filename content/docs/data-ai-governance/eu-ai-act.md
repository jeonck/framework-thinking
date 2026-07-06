---
title: EU AI Act
weight: 18
---

# EU AI Act
**EU Artificial Intelligence Act**

## 1. Overview of the EU AI Act — the World's First Comprehensive AI Regulation

```mermaid
flowchart LR
    A["Indiscriminate AI adoption<br/>(technology-first)"] --"Risk-based<br/>4-tier classification"--> B["Tiered regulatory<br/>obligations for<br/>AI systems"] --"Embed transparency<br/>and safety"--> C["Build a trustworthy<br/>AI ecosystem"]

    style A fill:#FFEBEE,stroke:#D32F2F,color:#000
    style B fill:#E3F2FD,stroke:#1976D2,color:#000
    style C fill:#E8F5E9,stroke:#388E3C,color:#000
```

**Definition**: **The world's first comprehensive AI regulation**, enacted by the European Union in 2024, which systematically classifies the risk that AI systems can pose and imposes tiered obligations based on risk level to ensure safe and transparent AI adoption.

**Characteristics**:
 **(Risk-based approach)** Classifies AI into four tiers — unacceptable, high, limited, and minimal risk — and applies proportional regulation.
 **(Extraterritoriality)** The **Brussels effect** — it applies to any company worldwide that provides AI services to EU citizens.
 **(Global standardization)** Following GDPR, it acts as a reference point for global regulatory standardization in the AI field as well.

---

## 2. Core Structure of the EU AI Act

### A. The Risk-Based Four-Tier Classification

```mermaid
flowchart TD
    R1["Unacceptable Risk<br/>Use fully banned"]
    R2["High Risk<br/>Strict obligations imposed"]
    R3["Limited Risk<br/>Transparency obligations"]
    R4["Minimal Risk<br/>Self-regulation"]

    R1 --> R2 --> R3 --> R4

    style R1 fill:#dc3545,stroke:#c82333,color:#fff
    style R2 fill:#fd7e14,stroke:#e96b02,color:#fff
    style R3 fill:#ffc107,stroke:#e0a800,color:#000
    style R4 fill:#28a745,stroke:#218838,color:#fff
```

| Risk Level | Regulatory Intensity | Example Applications | Penalty for Violation |
|---|---|---|---|
| **Unacceptable Risk** | Fully banned | Real-time remote biometric identification, social scoring, behavioral manipulation | Up to €35 million or 7% of annual global turnover |
| **High Risk** | Strong regulation | Recruitment screening, loan approval, medical diagnosis, critical infrastructure operation | Up to €15 million or 3% of annual global turnover |
| **Limited Risk** | Transparency obligations | Chatbots, deepfakes, generative AI content (must disclose AI generation) | Up to €7.5 million or 1% of annual global turnover |
| **Minimal Risk** | Voluntary compliance | AI-powered games, spam filters, inventory-management AI | No specific requirement |

---

### B. High-Risk AI Compliance Requirements and Corporate Response

```mermaid
flowchart TD
    subgraph R1["　"]
        direction LR
        O1["Risk management system<br/>Design-to-retirement lifecycle<br/>Identify & mitigate risk"]
        O2["Data governance<br/>High-quality training data<br/>Remove & manage bias"]
        O3["Technical documentation<br/>System specs & performance<br/>Record keeping"]
    end
    subgraph R2["　"]
        direction LR
        O4["Human oversight<br/>Authority to intervene in<br/>automated decisions<br/>Kill-switch capability"]
        O5["Accuracy & robustness<br/>Resistant to attack, fault-tolerant<br/>Reliable performance"]
        O6["Conformity assessment<br/>Pre-deployment certification<br/>Registration in the EU database"]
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

| Compliance Requirement | Core Content | Application in Practice |
|---|---|---|
| **Risk management system** | Identifying, assessing, and mitigating risk across the AI lifecycle | Operate an AI risk registry and conduct periodic risk assessments |
| **Data governance** | Managing the quality, representativeness, and bias of training/validation data | Automate the data-quality pipeline and bias audits |
| **Technical documentation** | Maintaining detailed documentation on system design, performance, and limitations | Create and maintain model cards and datasheets |
| **Human oversight** | Human authority to review, intervene in, or reject automated AI decisions | Design human-in-the-loop workflows and retain decision logs |
| **Conformity assessment** | Third-party certification or self-assessment before deployment, followed by registration | Follow CE-marking-style procedures, register in the EU AI database |

---

## 3. Expected Benefits and Application of EU AI Act Compliance

| Category | Key Benefit | Application in Practice |
|---|---|---|
| **First-mover on the global standard** | Like GDPR, the EU AI Act is spreading as the global benchmark for AI regulation | Proactive compliance minimizes regulatory cost when entering global markets |
| **Risk management** | Preemptive risk classification blocks regulatory violations and fines | Build an AI system inventory and a risk-tier classification scheme |
| **Improved trust** | Higher customer/stakeholder trust through transparency and explainability | Adopt XAI and publish AI impact assessment (AIIA) results |
| **Response to generative AI** | Compliance with GPAI (general-purpose AI) rules makes LLM-based services safer | Use copyright-compliant training data, mandate labeling of AI-generated content |
