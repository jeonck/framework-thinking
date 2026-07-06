---
title: DevOps
weight: 7
---

# DevOps
**Development and Operations**

## 1. Overview of DevOps: A Culture and Set of Practices That Break Down the Wall Between Development and Operations
```mermaid
flowchart LR
    A["Silo between development and operations"] -- "Shift to integrated collaboration and automation" --> B["DevOps culture"]
```
**Definition**: An organizational culture and methodology that emphasizes communication, collaboration, and integration between software Development and Operations, enabling faster, higher-quality releases.

**Characteristics**:
**(CI/CD automation**) Automating continuous integration/deployment pipelines shortens release cycles and secures quality.
**(CAMS values**) Realizes DevOps culture through the four core values of Culture, Automation, Measurement, and Sharing.
**(Collaborative culture**) Breaks down the boundary between development and operations to achieve shared ownership and fast feedback loops.

---

## 2. DevOps Pipeline and Key Technical Elements

### a. The DevOps Infinity Loop (Lifecycle)

```mermaid
flowchart LR
    A["Siloed operation<br/>(dev/ops separated)"] -->|"Challenge<br/>(deployment bottleneck/ops burden)"| B{"Transformation mechanism"}
    B -->|"CI/CD automation"| C["DevOps pipeline\n(integration/deployment)"]
    B -->|"Culture improvement"| D["Collaboration & sharing\n(CAMS)"]

    C --> E["Innovating time-to-market\n(Agility & Stability)"]
    D --> E
```

| Stage | Key Activities | Core Tools (Examples) |
|---|---|---|
| **CI (Continuous Integration**) | Automate code integration, build, and unit testing | Jenkins, GitLab CI, GitHub Actions |
| **CD (Continuous Deployment**) | Automate production deployment, apply release strategies | ArgoCD, Spinnaker, Terraform |
| **IaC (Infrastructure as Code**) | Provision and manage infrastructure through code | Terraform, Ansible, CloudFormation |
| **Monitoring / Logging** | Track service availability and performance in real time | Prometheus, Grafana, ELK Stack |

---

### b. The CAMS Model for DevOps Success

```mermaid
flowchart TD
  ROOT["DevOps CAMS"]
  C["Culture"]
  A["Automation"]
  M["Measurement"]
  S["Sharing"]

  ROOT --> C
  ROOT --> A
  ROOT --> M
  ROOT --> S

  C --> D1["An organizational culture of communication, collaboration, and sharing"]
  A --> D2["CI/CD pipelines and deployment automation"]
  M --> D3["Data management based on KPIs and performance metrics"]
  S --> D4["Spreading knowledge, tools, and success/failure cases"]

  style ROOT fill:#1E3A5F,color:#fff
```

| Core Value | Detailed Description | Practical Application |
|---|---|---|
| **Culture** | Breaking down silos and establishing shared goals | Build cross-functional teams |
| **Automation** | Preventing human error and revolutionizing deployment speed | Build a pipeline-based automated deployment system |
| **Measurement** | Objective, data-driven decision-making | Measure lead time, deployment frequency, and MTTR |
| **Sharing** | Raising capability across the whole organization | Share via internal tech blogs, wikis, and post-mortems |

---

## 3. Expected Benefits and Adoption Strategy of DevOps

| Category | Expected Benefits | Application and Practical Use |
|---|---|---|
| **Agility** | Shortens time-to-market | Respond quickly to customer needs through frequent, small releases |
| **Reliability** | Early defect detection and faster recovery | Maximize service availability through automated testing and monitoring |
| **Efficiency** | Eliminates repetitive work and optimizes resources | Reduce operational burden by integrating with cloud-native environments (e.g., K8s) |
