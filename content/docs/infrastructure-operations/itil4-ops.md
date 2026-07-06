---
title: ITIL 4 Operations
weight: 1
---

# ITIL 4 Operations
**ITIL 4 Service Operations and Practices**

## 1. Overview of ITIL 4 Operational Practices: The Core of Reliable Service Delivery

```mermaid
flowchart LR
    A["Reactive, incident-driven operations"] -- "Shift to co-created value and proactive operations" --> B["ITIL 4 Operations"]
```

**Definition**: The core practice area of ITIL 4 responsible for the day-to-day operation and management of IT services in order to continuously deliver an agreed level of value to customers.

**Characteristics**:
**(Practice-centered)** Shifts from ITIL v3's process-centric model to flexible, broader-scoped Practices.
**(Proactive operations)** Moves beyond reactive incident response toward proactive operations driven by monitoring and analysis.
**(Value co-creation)** Emphasizes a co-creation model in which the service provider and consumer jointly create value.

---

## 2. Core Operational Practices and the Service Desk Model in ITIL 4

### a. Interaction Among Key Operational Practices

```mermaid
flowchart LR
    IM["Incident Mgt"]
    PM["Problem Mgt"]
    CM["Change Enablement"]
    SR["Service Request<br/>Fulfillment"]

    IM --> PM
    PM --> CM
    IM <--> SR
    CM --> IM

    style IM fill:#FFEBEE,stroke:#D32F2F
    style PM fill:#E3F2FD,stroke:#1976D2
    style CM fill:#F1F8E9,stroke:#689F38
```

| Practice | Core Purpose | Key Activities |
|---|---|---|
| **Incident Management** | Restore the service as quickly as possible | Identify, log, categorize, and urgently restore incidents |
| **Problem Management** | Eliminate the root cause of incidents and prevent recurrence | Root cause analysis (RCA), registering known errors (KE) |
| **Change Enablement** | Minimize risk arising from changes | Change impact analysis, approval (CAB), deployment plan review |
| **Monitoring and Event Management** | Detect status changes and respond | Log analysis, threshold setting, automated alerting |

---

### b. The Evolving Role of the Service Desk

```mermaid
flowchart TD
    subgraph R1["　"]
        direction LR
        D1["Single Point of Contact (SPOC)<br/>A unified communication<br/>channel between users and IT"]
        D2["Customer-experience focus<br/>Moving beyond technical support<br/>to raise user satisfaction"]
    end
    subgraph R2["　"]
        direction LR
        D3["Automation and self-service<br/>Chatbots and knowledge bases<br/>improve first-contact resolution"]
        D4["Business alignment<br/>Prioritizing work based<br/>on business impact"]
    end

    style D1 fill:#E3F2FD,stroke:#1976D2,color:#000
    style D2 fill:#F3E5F5,stroke:#7B1FA2,color:#000
    style D3 fill:#FFF3E0,stroke:#F57C00,color:#000
    style D4 fill:#E8F5E9,stroke:#388E3C,color:#000
    style R1 fill:none,stroke:none
    style R2 fill:none,stroke:none
```

| Category | Description of Key Role | Notes |
|---|---|---|
| **SPOC** | Serves as the Single Point of Contact | Unifies the communication channel |
| **Omni-channel** | Integrates phone, email, chat, and portal channels | Improves user convenience |
| **Knowledge Base** | Accumulates and shares resolution cases (SOPs) | Improves first-contact resolution (FCR) |

---

## 3. Outcomes of ITIL 4 Operations Adoption and Continuous Improvement

| Category | Expected Benefits | Application and Practical Use |
|---|---|---|
| **Service stability** | Minimizes downtime | Monitor SLA compliance and manage availability metrics |
| **Operational efficiency** | Automates repetitive tasks and optimizes resources | Expand use of Standard Changes and adopt automation tools |
| **Data-driven operations** | Decision-making centered on objective metrics | Apply ITIL 4's Continual Improvement model |
