---
title: Tuckman Stages
weight: 1
---

# Tuckman Stages
**Team Development Stages — Forming · Storming · Norming · Performing · Adjourning**

## 1. Overview: A Model for Optimizing the Timing of Leadership Intervention Across 4+1 Stages of Team Development

```mermaid
flowchart LR
    A["Early team formation<br/>Roles/norms unclear<br/>Conflict/anxiety present"] --"Recognize each stage,<br/>intervene with timely leadership"--> B["Understand and respond<br/>to each stage's traits"] --"Reach the high-performance<br/>stage sooner"--> C["An autonomous, high-performing team —<br/>Performing achieved"]

    style A fill:#FFEBEE,stroke:#D32F2F,color:#000
    style B fill:#E3F2FD,stroke:#1976D2,color:#000
    style C fill:#E8F5E9,stroke:#388E3C,color:#000
```

**Definition**: A team-development model proposed by Bruce Tuckman (1965), later extended with an Adjourning stage together with Mary Ann Jensen. It describes how a newly formed team passes through four stages — **Forming → Storming → Norming → Performing** — to reach high performance, ending with an **Adjourning** stage when the project concludes.

**Characteristics**:
 **(A fixed stage order**) Every team must pass through these stages in order — none can be skipped, though regression is possible (member changes or shifting goals can trigger a return to Storming).
 **(Leadership style**) Leaders must adopt a **different leadership style** at each stage — directive early on, delegating later.
 **(The awareness effect**) Simply recognizing which stage a team is in raises both members' and leaders' **tolerance for anxiety and conflict**.

---

## 2. Core Components of the Tuckman Stages

### A. The 4+1 Stage Team Development Model

```mermaid
flowchart LR
    F["Forming<br/>Forming<br/>Politeness, exploration<br/>Roles unclear"]
    S["Storming<br/>Storming<br/>Conflict, resistance<br/>Power struggles"]
    N["Norming<br/>Norming<br/>Rules agreed<br/>Trust forms"]
    P["Performing<br/>Performing<br/>Autonomous cooperation<br/>High performance"]
    A["Adjourning<br/>Adjourning<br/>Goal achieved<br/>Team disbands"]

    F --> S --> N --> P --> A
    S -->|"Regression possible"| F
    P -->|"On membership change"| S

    style F fill:#E3F2FD,stroke:#1976D2,color:#000
    style S fill:#FFEBEE,stroke:#D32F2F,color:#000
    style N fill:#FFF3E0,stroke:#F57C00,color:#000
    style P fill:#E8F5E9,stroke:#388E3C,color:#000
    style A fill:#f5f5f5,stroke:#ccc,color:#555
```

**Team Characteristics by Stage in Detail**

| Stage | Team Atmosphere | Member Behavior | Productivity Level | IT Team Example |
|---|---|---|---|---|
| **Forming** | Polite, cautious, expectant, anxious | Explore each other, observe roles, wait for direction | Low | Kickoff meeting, onboarding, team building |
| **Storming** | Conflict, frustration, competition, resistance | Compete over roles, clash over methodology, challenge leadership | Lowest | Arguments over development approach, code-review conflicts |
| **Norming** | Trust, cohesion, cooperation, shared rules | Agree on roles, exchange feedback, adopt a common way of working | Rising | Coding conventions, meeting rules, review culture take hold |
| **Performing** | Autonomy, engagement, interdependence, achievement | Self-organize, solve problems creatively, support each other | Highest | Autonomous sprints, tackling technical challenges |
| **Adjourning** | A sense of accomplishment, wistfulness, anxiety, farewell | Wrap up results, transfer knowledge, close out relationships | Declining | Project completion, team disbanding, retrospective |

---

### B. Leadership Intervention Strategy by Stage

```mermaid
flowchart TD
    subgraph R1["　"]
        direction LR
        LF["Forming leadership<br/>Directing<br/>Set clear goals/roles<br/>Present team norms/process"]
        LS["Storming leadership<br/>Coaching<br/>Mediate conflict, explore causes<br/>Agree on a decision-making method"]
    end
    subgraph R2["　"]
        direction LR
        LN["Norming leadership<br/>Supporting<br/>Strengthen team autonomy<br/>Provide positive feedback"]
        LP["Performing leadership<br/>Delegating<br/>Minimize interference<br/>Act as an obstacle-remover"]
    end

    style LF fill:#E3F2FD,stroke:#1976D2,color:#000
    style LS fill:#FFEBEE,stroke:#D32F2F,color:#000
    style LN fill:#FFF3E0,stroke:#F57C00,color:#000
    style LP fill:#E8F5E9,stroke:#388E3C,color:#000
    style R1 fill:none,stroke:none
    style R2 fill:none,stroke:none
```

**A Leadership Checklist by Stage**

| Stage | What a Leader Should Do | What a Leader Should Not Do |
|---|---|---|
| **Forming** | Set clear goals/roles/expectations, run team-building activities | Over-control in an attempt to preempt conflict |
| **Storming** | Surface and resolve conflict rather than hide it, mediate clashing interests | Avoid conflict or suppress it through force |
| **Norming** | Gradually hand over autonomy, respect the team's agreements | Unilaterally change norms the team already agreed on |
| **Performing** | Secure resources, remove obstacles, recognize and celebrate results | Unnecessary oversight or interference with a high-performing team |
| **Adjourning** | Formally recognize achievements, document knowledge, hold a proper send-off | Treat disbanding as purely administrative, skip expressing gratitude |

**Triggers for Storming to Recur in IT Projects**

| Trigger | Impact | Response |
|---|---|---|
| Core member turnover | Roles/trust must be re-established | Onboarding session + re-agree team roles |
| Tech-stack change | Renewed competition over expertise, anxiety | Technology-transition training + transparent decision-making |
| Sudden change in goals/priorities | Directional confusion, conflicting individual interests | A whole-team goal-resetting workshop |
| Leadership change | A power vacuum, challenges to the new leader | Collaborative handoff between outgoing and incoming leader |

---

## 3. Expected Benefits and Practical Application of the Tuckman Stages

| Category | Key Expected Benefit | Practical Application |
|---|---|---|
| **Normalizing conflict** | Recognizes Storming as a necessary process, not an abnormality | When conflict arises, frame it as "we're in Storming right now" to ease anxiety |
| **Optimized leadership** | Accelerates team development through stage-appropriate leadership | Shift leadership style from directive in Forming to delegating in Performing |
| **Team diagnosis** | Diagnosing the team's current stage to decide how to intervene | Self-assess "which stage are we in?" during a monthly team retrospective |
| **Agile integration** | Anticipate and prepare for Storming recurrence when sprint team composition changes | Run a team-building session to accelerate Forming when a new member joins |
