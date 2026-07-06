---
title: "SAFe (Scaled Agile Framework)"
weight: 7
---

# SAFe (Scaled Agile Framework)

## 1. Overview: The Agile Standard for Large Organizations

```mermaid
flowchart LR
    A["Individual agile teams"] -- "Shift to enterprise-wide<br/>scaling and alignment" --> B["SAFe (Scaled Agile Framework)"]
```

**Definition**: A framework that scales agile and Lean principles so that dozens or hundreds of people can collaborate to develop complex systems in a large enterprise environment.

**Characteristics**:
 **(ART-centered)** The Agile Release Train (ART) lets multiple teams deliver value in sync on a shared cadence.
 **(Strategic alignment)** Vertically aligns strategy and execution across four levels: Portfolio → Large Solution → Program → Team.
 **(An elaborate structure)** Clearly defines roles, events, and artifacts so agile can be run systematically even in a large organization.

---

## 2. Core Components and Operating Model of SAFe

### A. The Four Configuration Levels of SAFe (Core Competencies)

```mermaid
flowchart TD
    subgraph PORTFOLIO["Portfolio Level (strategy/budget)"]
        P["Strategic themes, value-stream management"]
    end
    subgraph LARGE["Large Solution Level (complex systems)"]
        L["Solution Train, integrating multiple ARTs"]
    end
    subgraph ESSENTIAL["Essential Level (core of execution)"]
        E["ART (Agile Release Train), PI Planning"]
    end
    subgraph TEAM["Team Level (team execution)"]
        T["Scrum / Kanban teams"]
    end

    PORTFOLIO --> LARGE --> ESSENTIAL --> TEAM

    style ESSENTIAL fill:#E3F2FD,stroke:#1976D2,stroke-width:2px
```

| Level | Core Role & Activity | Notes |
|---|---|---|
| **Essential** | Periodic releases through ART configuration | SAFe's most basic and essential level |
| **Portfolio** | Setting strategic direction and value-stream-based budget allocation | Key to business agility |
| **Large Solution** | Collaboration to develop massive systems (e.g., aircraft, autonomous vehicles) | Synchronization across multiple ARTs |

---

### B. ART (Agile Release Train) and PI Planning

```mermaid
flowchart TD
  ROOT["ART & PI Planning"]
  ART["ART (Agile Release Train)"]
  PI["PI Planning"]
  IP["IP Iteration"]

  ROOT --> ART
  ROOT --> PI
  ROOT --> IP

  ART --> A1["A virtual organization of 50-125 people"]
  ART --> A2["Synchronized sprint cadence"]

  PI --> B1["A large-scale planning event every 8-12 weeks"]
  PI --> B2["Managing dependencies and setting integration goals"]

  IP --> C1["Innovation and planning period"]
  IP --> C2["Training, retrospectives, addressing technical debt"]

  style ROOT fill:#1E3A5F,color:#fff
```

| Key Concept | Detailed Description | Role |
|---|---|---|
| **RTE** | Release Train Engineer | Acts as the ART's scrum master, facilitates the train |
| **Product Mgt** | Product Management | Sets ART-level backlog priority and vision |
| **System Arch** | System Architect | Ensures technical consistency, designs the shared architecture |

---

## 3. Expected Benefits and Considerations for Adopting SAFe

| Category | Key Expected Benefit | Practical Application |
|---|---|---|
| **Enterprise-wide alignment** | Consistency between strategy and execution | Unified visibility from portfolio down to team |
| **Predictability** | Cadence-based schedule management | Resolve dependencies up front via PI Planning, improve schedule adherence |
| **Built-in quality** | System-level quality assurance | Minimize technical debt through Built-in Quality practices |
| **Business value** | Reorganizing around value streams | Drives a shift from functional silos toward purpose-based organization |
