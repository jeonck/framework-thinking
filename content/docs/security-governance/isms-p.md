---
title: ISMS-P
weight: 2
---

# ISMS-P
**Information Security & Personal Information Management System**

## 1. Overview: Korea's Integrated Information Security and Personal Information Protection Certification, ISMS-P

```mermaid
flowchart LR
    A["Dual, separate security/<br/>personal-information management"] -- "Transition to a unified<br/>management-system certification" --> B["ISMS-P system"]
```
**Definition**: A Korean certification scheme that integrates the Information Security Management System (ISMS) and the Personal Information Management System (PIMS), certifying whether an organization safely protects critical information assets and systematically manages the flow of personal information.

**Characteristics**:
 **(Statutory obligation**) Certification is mandatory for businesses above a certain size under Korea's Network Act and Personal Information Protection Act.
 **(Integrated system**) Consolidates information security (ISMS) and personal information protection (PIMS) into a single audit, improving certification efficiency.
 **(102 control items**) Consists of 102 certification items spanning management-system establishment through security at each stage of personal-data processing.

---

## 2. ISMS-P Certification Criteria and Governance Structure

### A. The 3-Domain Integrated Management Model

```mermaid
flowchart TD
    subgraph AREA1["1. Establishing & Operating the Management System (16 items)"]
        A1["System setup / risk management / operation and improvement"]
    end
    subgraph AREA2["2. Protective Measures Requirements (64 items)"]
        A2["Personnel security / asset management / service security / incident response, etc."]
    end
    subgraph AREA3["3. Requirements per Personal-Data Processing Stage (22 items)"]
        A3["Collection / use / provision / destruction / data-subject rights protection"]
    end

    AREA1 --> AREA2
    AREA2 --> AREA3
    AREA3 --> AREA1

    style AREA1 fill:#E3F2FD,stroke:#1976D2
    style AREA3 fill:#FFF3E0,stroke:#F57C00
```

| Domain | Key Content | Number of Certification Items |
|---|---|---|
| **Management system establishment/operation** | Policy establishment, organizational structure, scope setting, risk management | 16 |
| **Protective measures requirements** | Physical/technical security, access control, encryption, operational security | 64 |
| **Personal-data processing stages** | Security measures for collection, retention, use, provision, and destruction | 22 |

---

### B. ISMS-P Certification Procedure and Lifecycle

```mermaid
flowchart LR
    PRE["Preparation<br/>(scope setting / gap analysis)"]
    EST["Build/operate<br/>(policy establishment / security measures)"]
    AUDIT["Audit<br/>(document/on-site review)"]
    CERT["Certification<br/>(deliberation / certificate issuance)"]
    MAINT["Maintenance<br/>(follow-up/renewal review)"]

    PRE --> EST --> AUDIT --> CERT --> MAINT
    MAINT --> AUDIT
```

| Stage | Activity | Notes |
|---|---|---|
| **Risk assessment** | Determine acceptable risk level via asset identification and threat/vulnerability analysis | Core stage |
| **Corrective action** | Remediate nonconformities found during the audit | Must meet the remediation deadline |
| **Follow-up audit** | Perform annual periodic checks during the 3-year certification validity period | Ongoing maintenance |

---

## 3. Expected Benefits and Practical Application of Adopting ISMS-P

| Category | Key Expected Benefit | Application & Practical Use |
|---|---|---|
| **Legal conformance** | Demonstrates compliance with relevant laws (Network Act, Personal Information Protection Act) | Removes the fine/penalty risk for companies subject to mandatory certification |
| **Improved security posture** | Establishes a systematic information security management process | Prevents security incidents by building an ongoing risk management system |
| **External trust** | Enhances corporate image and customer trust | Used as security evidence when registering as a supplier to public institutions and large enterprises |
| **Insurance discounts** | Additional benefits such as cyber insurance | Can be linked to information security disclosure and insurance premium reductions |
