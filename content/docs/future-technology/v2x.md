---
title: V2X
weight: 8
---

# V2X
**Vehicle-to-Everything — the Communication Framework for Autonomous Driving**

## 1. Overview of V2X, a Communication Framework That Connects Vehicles, Infrastructure, and Pedestrians in Real Time

```mermaid
flowchart LR
    A["Reliant on driver judgment —<br/>limited field of view,<br/>limited reaction speed"] --"V2X real-time<br/>communication links"--> B["360-degree situational awareness —<br/>vehicles, infrastructure, pedestrians"] --"Accident prevention,<br/>traffic optimization"--> C["Autonomous-driving safety,<br/>the smart city realized"]

    style A fill:#FFEBEE,stroke:#D32F2F,color:#000
    style B fill:#E3F2FD,stroke:#1976D2,color:#000
    style C fill:#E8F5E9,stroke:#388E3C,color:#000
```

**Definition**: A next-generation communication framework in which a vehicle communicates in real time with **everything** around it — other vehicles (V2V), road infrastructure (V2I), pedestrians (V2P), the network (V2N), and the power grid (V2G) — sharing surrounding conditions and cooperating to improve autonomous-driving safety and optimize traffic flow.

**Characteristics**:
**(Compensates for sensor limits)** V2X communication overcomes non-line-of-sight blind spots that cameras, radar, and lidar alone cannot perceive.
**(Ultra-low-latency communication)** Exchanges safety messages within milliseconds via DSRC (5.9 GHz) or C-V2X (LTE/5G).
**(Smart infrastructure)** Core infrastructure for achieving SAE Level 3+ autonomous driving and for **smart cities and smart roads**.

---

## 2. Core Structure of V2X

### A. V2X Communication Types and Structure

```mermaid
flowchart TD
    VEH["Vehicle"]

    subgraph R1["　"]
        direction LR
        V2V["V2V<br/>vehicle-to-vehicle —<br/>forward-collision warning,<br/>cooperative emergency braking"]
        V2I["V2I<br/>vehicle-to-infrastructure —<br/>traffic lights, CCTV, RSU —<br/>receiving traffic information"]
        V2P["V2P<br/>vehicle-to-pedestrian —<br/>sharing smartphone location,<br/>preventing crosswalk collisions"]
    end
    subgraph R2["　"]
        direction LR
        V2N["V2N<br/>vehicle-to-network —<br/>cloud/MEC —<br/>maps, OTA updates"]
        V2G["V2G<br/>vehicle-to-grid —<br/>coordinating EV charge/discharge,<br/>linkage to the smart grid"]
    end

    VEH --> V2V
    VEH --> V2I
    VEH --> V2P
    VEH --> V2N
    VEH --> V2G

    style VEH fill:#1E3A5F,stroke:#1E3A5F,color:#fff
    style V2V fill:#E3F2FD,stroke:#1976D2,color:#000
    style V2I fill:#F3E5F5,stroke:#7B1FA2,color:#000
    style V2P fill:#E8F5E9,stroke:#388E3C,color:#000
    style V2N fill:#FFF3E0,stroke:#F57C00,color:#000
    style V2G fill:#FFEBEE,stroke:#D32F2F,color:#000
    style R1 fill:none,stroke:none
    style R2 fill:none,stroke:none
```

**Comparing V2X Communication Technologies**

| Approach | Standard | Range | Latency | Characteristics |
|---|---|---|---|---|
| **DSRC** | IEEE 802.11p | ~1km | ~2ms | Infrastructure-independent, immediate response; high deployment cost |
| **C-V2X (LTE)** | 3GPP Release 14 | ~a few km | ~20ms | Leverages existing LTE infrastructure, wide coverage |
| **C-V2X (5G NR)** | 3GPP Release 16+ | ~a few km | Under 1ms | Ultra-low latency, high reliability; supports Level 4+ autonomy |
| **Hybrid** | DSRC + C-V2X | Combined | Situational | Combines direct and network-based communication |

---

### B. Autonomous-Driving Safety and Security Framework

```mermaid
flowchart LR
    subgraph SAFETY["Safety Message System (BSM)"]
        direction TB
        S1["BSM<br/>Basic Safety Message —<br/>position, speed, heading —<br/>broadcast 10x/second"]
        S2["SPAT/MAP<br/>signal phase/timing,<br/>intersection map data,<br/>signal-coordinated driving"]
        S3["RSA<br/>Roadside Alert —<br/>construction, accidents, weather —<br/>hazard-zone notification"]
    end

    subgraph SEC["Security Framework (PKI/V2X Security)"]
        direction TB
        P1["PKI authentication —<br/>pseudonym certificates,<br/>vehicle-identity verification,<br/>privacy protection"]
        P2["Message signing/verification —<br/>prevents tampering,<br/>blocks replay attacks,<br/>ensures integrity"]
    end

    SAFETY --> SEC

    style SAFETY fill:#E3F2FD,stroke:#1976D2,color:#1E3A5F
    style SEC    fill:#FFEBEE,stroke:#D32F2F,color:#B71C1C
```

**V2X Security Threats and Countermeasures**

| Threat Type | Attack Scenario | Countermeasure |
|---|---|---|
| **Message forgery** | A fake collision-warning message forces a vehicle to brake suddenly | PKI digital signatures, message-integrity verification |
| **Location tracking** | Continuously tracking a specific vehicle via its V2X messages | Periodically rotate pseudonym certificates |
| **Sybil attack** | Traffic disruption caused by messages from many fake vehicles | Trust-based message filtering, anomaly detection |
| **Replay attack** | Replaying an old valid message to trigger a malfunction | Timestamp and sequence-number verification |
| **DoS attack** | Overloading the V2X channel to block safety messages | Channel priority management, blocking abnormal traffic |

---

## 3. Expected Benefits and Application of V2X Technology

| Category | Key Expected Benefits | Application and Practical Approach |
|---|---|---|
| **Traffic safety** | Can prevent up to 80% of intersection collisions | Automate intersection safe-speed control via V2I signal coordination |
| **Traffic efficiency** | Signal optimization and platooning save fuel and time | Build a smart signal-control system linked to a C-ITS platform |
| **Advancing autonomous driving** | Removing sensor blind spots secures Level 3–4 safety | Prioritize RSU infrastructure on highway autonomous-driving corridors |
| **Smart cities** | Real-time traffic data optimizes urban traffic | Feed V2X data into a digital-twin city platform |
