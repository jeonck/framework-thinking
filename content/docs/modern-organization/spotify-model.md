---
title: Spotify Model
weight: 8
---

# Spotify Model
**Spotify's Engineering Culture & Organization**

## 1. Overview: Balancing Autonomy and Alignment

```mermaid
flowchart LR
    A["Isolated agile teams"] -- "Pursuing harmony between autonomy<br/>and company-wide alignment" --> B["Spotify Model"]
```

**Definition**: An organizational structure developed at the music-streaming service Spotify — a purpose-oriented matrix organization model that maximizes small-team autonomy while maintaining company-wide alignment.

**Characteristics**:
 **(Four organizational units**) Achieves both autonomy and alignment through the distinctive units of Squad, Tribe, Chapter, and Guild.
 **(A "fail fast" culture**) Accelerates innovation through a "fail fast, learn fast" culture of rapid experimentation and learning from failure.
 **(Managing technical debt**) Explicitly manages technical debt to sustain long-term development speed and code quality.

---

## 2. Organizational Units of the Spotify Model

### A. Balancing Purpose and Function (Squad to Guild)

```mermaid
flowchart TD
    subgraph TRIBE["Tribe (a collection of related-purpose Squads)"]
        subgraph SQUAD1["Squad A"]
            direction TB
            A1["Dev"] --- A2["Design"] --- A3["PO"]
        end
        subgraph SQUAD2["Squad B"]
            direction TB
            B1["Dev"] --- B2["Design"] --- B3["PO"]
        end
    end

    subgraph CHAPTER["Chapter (a functional group of same-discipline experts)"]
        A1 -.- B1
    end

    subgraph GUILD["Guild (a company-wide community of interest)"]
        A1 === B2
    end

    style TRIBE fill:#F1F8E9,stroke:#689F38
    style SQUAD1 fill:#E3F2FD,stroke:#1976D2
```

| Unit | Nature | Key Role |
|---|---|---|
| **Squad** | Purpose-oriented (cross-functional) | The smallest unit owning a specific service capability end to end |
| **Tribe** | Domain-oriented (a collective) | A federation of related Squads covering a related business area |
| **Chapter** | Function-oriented (vertical) | Strengthens skills and standardizes practice among same-discipline engineers (e.g., backend, iOS) |
| **Guild** | Interest-oriented (horizontal) | Company-wide knowledge sharing on a topic (e.g., security, performance) regardless of role |

---

### B. Spotify's Autonomy-Alignment Matrix

```mermaid
flowchart TD
  ROOT["Autonomy-Alignment Matrix"]
  Q1["Low Alignment / Low Autonomy"]
  Q2["High Alignment / Low Autonomy"]
  Q3["Low Alignment / High Autonomy"]
  Q4["High Alignment / High Autonomy (the goal)"]

  ROOT --> Q1
  ROOT --> Q2
  ROOT --> Q3
  ROOT --> Q4

  Q1 --> D1["Confusion and a lack of management"]
  Q2 --> D2["Command and control, a passive team"]
  Q3 --> D3["Teams act independently, company goals are lost"]
  Q4 --> D4["Leaders define the problem, teams find the solution"]

  style ROOT fill:#1E3A5F,color:#fff
```

| Core Principle | Description | Notes |
|---|---|---|
| **Autonomy** | Teams decide for themselves how to solve a problem | Boosts motivation and speed |
| **Alignment** | Every team understands and shares the company's vision and strategy | Produces consistent business value |
| **Loose coupling** | Minimizing dependencies between services allows independent deployment | Ensures technical agility |

---

## 3. Expected Benefits and Practical Application of the Spotify Model

| Category | Key Expected Benefit | Practical Application |
|---|---|---|
| **Speed of innovation** | Fewer decision-making layers | Establish rapid experimentation and release cycles at the Squad level |
| **Talent growth** | Skill development through Chapters | Code review and best-practice sharing among same-discipline experts |
| **Cultural cohesion** | Guilds prevent knowledge fragmentation | Maintain company-wide technical standards and culture as the org grows |
| **Risk distribution** | Fault isolation and fast recovery | Improve system stability by pairing with microservices (MSA) |
