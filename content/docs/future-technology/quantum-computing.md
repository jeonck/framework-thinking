---
title: Quantum Computing
weight: 4
---

# Quantum Computing
**Quantum Computing & Information**

## 1. Overview of Quantum Computing, a Fundamental Innovation in the Computing Paradigm
```mermaid
flowchart LR
    A["Binary bit computation"] -- "Shift to qubits based on superposition and entanglement" --> B["Quantum computing"]
```
**Definition**: A technology that exponentially increases computational speed by using qubits, which exploit the quantum-mechanical phenomena of **superposition** and **entanglement**, instead of classical bits (0 or 1).

**Characteristics**:
**(Quantum advantage)** Leverages superposition and entanglement to deliver computational power that overwhelms classical supercomputers on specific problems.
**(Algorithmic advantage)** Achieves exponential speedups in Shor's algorithm (factoring) and Grover's algorithm (search).
**(Security impact)** Threatens current RSA/ECC cryptosystems, accelerating the shift to Post-Quantum Cryptography (PQC).

---

## 2. Core Principles and Architecture of Quantum Computing

### A. Key Physical Properties of Quantum Systems

```mermaid
flowchart LR
    subgraph SUP["Superposition"]
        A["0 and 1 exist simultaneously —<br/>2^n states processed in parallel"]
    end

    subgraph ENT["Entanglement"]
        B["Strong correlation between qubits —<br/>synchronized information at a distance"]
    end

    SUP --- ENT

    style SUP fill:#E3F2FD,stroke:#1976D2
    style ENT fill:#F3E5F5,stroke:#7B1FA2
```

| Core Principle | Description | Business Value |
|---|---|---|
| **Superposition** | n qubits represent 2^n states simultaneously | Exponential parallel computation performance |
| **Entanglement** | The state of one qubit instantly affects another | Simulating relationships between complex data |
| **Quantum interference** | Adjusts probability distributions to maximize the chance of the correct answer | Key to solving optimization problems |

---

### B. Quantum Computing Implementation Approaches and Technology Stack

```mermaid
flowchart TD
    subgraph R1["　"]
        direction LR
        HW["Hardware approaches<br/>Superconducting circuits (IBM, Google)<br/>Ion trap (IonQ, Honeywell)<br/>Photonic (Xanadu)"]
        AL["Core algorithms<br/>Shor (factoring)<br/>Grover (data search)<br/>VQE (quantum chemistry simulation)"]
    end
    subgraph R2["　"]
        direction LR
        SW["Software/frameworks<br/>Qiskit (IBM)<br/>Cirq (Google)<br/>Braket (AWS)"]
        ER["Error correction<br/>Quantum Error Correction<br/>NISQ → fault tolerance —<br/>improving qubit accuracy"]
    end

    style HW fill:#E3F2FD,stroke:#1976D2,color:#000
    style AL fill:#F3E5F5,stroke:#7B1FA2,color:#000
    style SW fill:#E8F5E9,stroke:#388E3C,color:#000
    style ER fill:#FFF3E0,stroke:#F57C00,color:#000
    style R1 fill:none,stroke:none
    style R2 fill:none,stroke:none
```

| Category | Key Content | Notes |
|---|---|---|
| **NISQ** | Noisy Intermediate-Scale Quantum | Present-day, medium-scale quantum devices with errors |
| **Error correction** | Quantum Error Correction (QEC) | Essential technology for practical quantum computers |
| **Cooling systems** | Cryogenic equipment | Physical constraint and requirement of superconducting approaches |

---

## 3. Ripple Effects and Industry Outlook for Quantum Computing

| Category | Key Impact / Application Area | Response Strategy |
|---|---|---|
| **Security and cryptography** | Threatens public-key cryptosystems (RSA, etc.) | Adopt and prepare Post-Quantum Cryptography (PQC) |
| **New materials/drugs** | Molecular-level simulation | Higher-efficiency batteries, shorter drug-candidate discovery timelines |
| **Finance/logistics** | Solving complex optimization problems | Portfolio optimization, logistics route optimization |
| **AI/ML** | Quantum machine learning (QML) | Innovations in large-scale data training and inference speed |
