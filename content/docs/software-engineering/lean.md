---
title: Lean Software Development
weight: 3
---

# Lean Software Development
**Eliminating Waste and Optimizing Value Stream Flow**

## 1. Overview of Lean Software Development, a Value-Stream Methodology Applying Toyota TPS's Waste-Elimination Philosophy to Software

```mermaid
flowchart LR
    A["Development process<br/>full of waste — overproduction,<br/>waiting, rework"] --"Applying the<br/>7 Lean principles"--> B["Value stream optimization<br/>identify and eliminate waste"] --"Continuous<br/>improvement (Kaizen)"--> C["Fast, efficient development<br/>centered on customer value"]

    style A fill:#FFEBEE,stroke:#D32F2F,color:#000
    style B fill:#E3F2FD,stroke:#1976D2,color:#000
    style C fill:#E8F5E9,stroke:#388E3C,color:#000
```

**Definition**: A development philosophy created by Mary and Tom Poppendieck by applying the Lean philosophy of the Toyota Production System (TPS) to software development — based on 7 principles that deliver value to customers quickly through the **elimination of waste** and **optimization of the value stream**.

**Characteristics**:
**(Applying the "3M" concept**) Applies Lean manufacturing's three types of waste — Muda (waste), Mura (unevenness), and Muri (overburden) — to software development.
**(A higher-order philosophy**) Serves as the theoretical foundation underlying Agile, Kanban, and DevOps.
**(Optimizing the whole flow**) Aims to optimize the **entire end-to-end value stream** rather than individual stages.

---

## 2. Core Structure of Lean Software Development

### A. The 7 Lean Principles

```mermaid
flowchart TD
    subgraph R1["　"]
        direction LR
        P1["1. Eliminate Waste<br/>Remove all activities<br/>that don't create value"]
        P2["2. Amplify Learning<br/>Shorten feedback loops<br/>accumulate knowledge through iteration"]
        P3["3. Decide as Late as Possible<br/>Gather as much information<br/>as possible before irreversible decisions"]
        P4["4. Deliver as Fast as Possible<br/>Deliver value in short cycles<br/>reflect feedback quickly"]
    end
    subgraph R2["　"]
        direction LR
        P5["5. Empower the Team<br/>Enable autonomous decision-making<br/>trust frontline experts"]
        P6["6. Build Integrity In<br/>Build quality in from the<br/>design stage, not after the fact"]
        P7["7. Optimize the Whole<br/>Optimize the entire value stream<br/>not individual parts"]
    end

    style P1 fill:#E3F2FD,stroke:#1976D2,color:#000
    style P2 fill:#F3E5F5,stroke:#7B1FA2,color:#000
    style P3 fill:#FFF3E0,stroke:#F57C00,color:#000
    style P4 fill:#FFEBEE,stroke:#D32F2F,color:#000
    style P5 fill:#E8F5E9,stroke:#388E3C,color:#000
    style P6 fill:#E0F2F1,stroke:#00796B,color:#000
    style P7 fill:#E8EAF6,stroke:#3949AB,color:#000
    style R1 fill:none,stroke:none
    style R2 fill:none,stroke:none
```

| Principle | Core Content | Application Example in SW Development |
|---|---|---|
| **Eliminate Waste** | Remove all activities and deliverables that don't contribute to customer value | Remove unnecessary documentation and unused feature development |
| **Amplify Learning** | Rapidly accumulate knowledge through short iterations and experiments | Prototypes, A/B testing, sprint retrospectives |
| **Decide as Late as Possible** | Defer irreversible decisions as long as possible under uncertainty | Deferring architecture decisions, option-based design |
| **Deliver as Fast as Possible** | Deploy frequently in small increments to shorten the feedback loop | CI/CD, small-batch deployments, feature flags |
| **Empower the Team** | Grant decision-making authority to frontline experts | Self-organizing teams, developers communicating directly with customers |
| **Build Integrity In** | Embed quality throughout the process | TDD, code review, continuous testing |
| **Optimize the Whole** | Maximize throughput of the entire flow, not individual stages | Value stream mapping, bottleneck removal |

---

### B. Value Stream Analysis and Eliminating Waste (Muda)

```mermaid
flowchart LR
    subgraph VSM["Value Stream Map"]
        direction LR
        REQ["Requirements<br/>Intake"] --> DEV["Development"] --> TEST["Testing"] --> DEP["Deployment"] --> OPS["Operations"]
    end

    subgraph WASTE["7 Types of Software Waste"]
        direction TB
        W1["Partially Done Work"]
        W2["Extra Processes"]
        W3["Extra Features"]
        W4["Task Switching"]
        W5["Waiting"]
        W6["Motion"]
        W7["Defects"]
    end

    VSM --> WASTE

    style VSM   fill:#E3F2FD,stroke:#1976D2,color:#1E3A5F
    style WASTE fill:#FFEBEE,stroke:#D32F2F,color:#B71C1C
```

**7 Types of Software Waste (Poppendieck**)

| Type of Waste | Example in SW Development | How to Eliminate |
|---|---|---|
| **Partially done work** | Unfinished features, branches, and documents pile up | Limit WIP (work in progress), complete in small units |
| **Extra processes** | Unnecessary approvals, documentation, meetings | Simplify processes, introduce automation |
| **Extra features** | YAGNI violations, building features that go unused | Prioritize MVP, develop only after customer validation |
| **Task switching** | Context-switching cost from multitasking | Focus on one task per person, use a Kanban board |
| **Waiting** | Waiting for code review, deployment approval, testing | Automate CI/CD, process pull requests promptly |
| **Motion** | Unnecessary switching between tools and systems | Build integrated development environments and automated pipelines |
| **Defects** | Cost of bug fixing and rework | Prevent through TDD, code review, and automated testing |

---

## 3. Expected Benefits and Application of Lean Software Development

| Category | Key Expected Benefits | Application and Practical Approach |
|---|---|---|
| **Shorter lead time** | Removing value-stream bottlenecks shortens the dev-to-deploy cycle | Use value stream mapping to visualize and eliminate wasteful stages |
| **Improved quality** | Built-in integrity reduces defects and rework cost | Adopt TDD and automated testing as standard development process |
| **Team productivity** | Eliminating waste expands time spent on real value creation | Visualize flow and resolve bottlenecks with WIP limits and Kanban boards |
| **Connection to DevOps** | Lean philosophy underlies CI/CD and automation | Establish an integrated Lean + Agile + DevOps development culture |
