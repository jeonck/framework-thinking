---
title: Ontology Framework
weight: 13
---

# Ontology Framework
**Ontology — Knowledge Representation and Conceptual Structuring**

## 1. Overview of Ontology — A Domain Knowledge System That Formalizes Concepts and Relationships So Machines Can Share and Reason Over Them

```mermaid
flowchart LR
    A["Unstructured,<br/>scattered knowledge<br/>and data"] --"Formally define<br/>classes, properties,<br/>relations"--> B["Ontology<br/>(machine-readable<br/>knowledge structure)"] --"Use in knowledge<br/>graphs, reasoning,<br/>and AI"--> C["Semantic search,<br/>recommendation,<br/>automated reasoning"]

    style A fill:#FFEBEE,stroke:#D32F2F,color:#000
    style B fill:#E3F2FD,stroke:#1976D2,color:#000
    style C fill:#E8F5E9,stroke:#388E3C,color:#000
```

**Definition**: A **formal, explicit system of knowledge representation** that defines the concepts (classes) of a specific domain and the relationships between them (properties, constraints) in a formal language, so that people and systems can share and reuse that knowledge.

**Characteristics**:
 **(Formalizing meaning)** Formalizes the semantics of data so machines can understand it and perform automated reasoning.
 **(Linked to the semantic web)** Built on W3C standard languages such as RDF and OWL, integrating with the **Semantic Web** ecosystem.
 **(Foundation for AI reasoning)** Serves as the core underlying structure for knowledge graphs, NLP, and AI reasoning engines.

---

## 2. Core Structure of Ontology

### A. Ontology Components

```mermaid
flowchart TD
    subgraph R1["　"]
        direction LR
        C1["Class<br/>Defines a conceptual category<br/>e.g., Person, Product"]
        C2["Property<br/>Defines an entity's attributes<br/>or relationships<br/>e.g., hasName, worksFor"]
        C3["Instance<br/>An actual member of a class<br/>e.g., 'John Doe' is-a Person"]
    end
    subgraph R2["　"]
        direction LR
        C4["Relation<br/>The connection structure<br/>between entities<br/>e.g., is-a, part-of, has"]
        C5["Axiom<br/>Defines constraints and rules<br/>e.g., single-valued,<br/>inverse relation"]
        C6["Representation language<br/>RDF, OWL, SPARQL<br/>Based on W3C standards"]
    end

    style C1 fill:#E3F2FD,stroke:#1976D2,color:#000
    style C2 fill:#F3E5F5,stroke:#7B1FA2,color:#000
    style C3 fill:#FFF3E0,stroke:#F57C00,color:#000
    style C4 fill:#FFEBEE,stroke:#D32F2F,color:#000
    style C5 fill:#E8F5E9,stroke:#388E3C,color:#000
    style C6 fill:#E0F2F1,stroke:#00796B,color:#000
    style R1 fill:none,stroke:none
    style R2 fill:none,stroke:none
```

| Component | Definition | Example |
|---|---|---|
| **Class** | A set (category) of concepts sharing common characteristics | `Person`, `Organization`, `Product` |
| **Property** | Describes a relationship between classes, or between a class and a value | `hasName`, `worksFor`, `hasAge` |
| **Instance** | An actual entity (individual case) belonging to a class | `John Doe` is-a `Person` |
| **Relation** | The semantic connection structure between entities | `is-a` (inheritance), `part-of` (composition), `has` (possession) |
| **Axiom** | Constraints and logical rules on knowledge representation | A `Person` has exactly one `birthDate` |
| **Representation language** | The W3C standard languages used to formalize an ontology | RDF (storage), OWL (representation), SPARQL (query) |

**Layers of Ontology Representation Languages**

| Language | Role | Characteristics |
|---|---|---|
| **RDF** | Resource Description Framework (subject-predicate-object triples) | The foundation of the graph-based data model |
| **OWL** | Web Ontology Language (expressing classes, properties, axioms) | Supports rich, reasoning-capable semantic expression |
| **SPARQL** | A query language for RDF data | Queries graph data in a manner similar to SQL |

---

### B. Knowledge Graphs and AI Applications

```mermaid
flowchart LR
    subgraph ONT["Ontology-Based Knowledge Graph"]
        direction TB
        N1["Node (Entity)<br/>Concept/instance"]
        N2["Edge (Relation)<br/>Relationship/property"]
        N1 --- N2
    end

    subgraph APP["Key Application Areas"]
        direction TB
        A1["Semantic search<br/>Meaning-based, precise search"]
        A2["AI reasoning engines<br/>Rule-based automated<br/>inference"]
        A3["Recommendation systems<br/>Relationship-based content<br/>recommendation"]
        A4["NLP/chatbots<br/>Question answering,<br/>named entity recognition"]
    end

    ONT --> APP

    style ONT fill:#E3F2FD,stroke:#1976D2,color:#1E3A5F
    style APP fill:#E8F5E9,stroke:#388E3C,color:#1B5E20
```

| Application Area | Approach | Representative Examples |
|---|---|---|
| **Knowledge graphs** | Building an entity-relationship graph based on an ontology | Google Knowledge Graph, DBpedia, Wikidata |
| **Semantic search** | Search based on concepts and meaning rather than keyword matching | Search-engine featured snippets, enterprise search |
| **AI reasoning** | Automated inference and derivation of new knowledge using OWL rules | Clinical decision support, automated compliance verification |
| **NLP/chatbots** | Named entity recognition (NER), relation extraction, question answering | Domain-specific chatbots, financial/legal QA systems |
| **Recommendation systems** | Collaborative filtering based on a user-item relationship graph | Content recommendation, expert matching, related-product recommendation |

---

## 3. Expected Benefits and Application of the Ontology Framework

| Category | Key Benefit | Application in Practice |
|---|---|---|
| **Knowledge reuse** | Preventing duplicate effort through standardized, shared domain knowledge | Establishing a common enterprise ontology shared across systems |
| **AI accuracy** | Better AI reasoning/NLP quality based on structured knowledge | Linking a knowledge graph into RAG (retrieval-augmented generation) systems |
| **Data integration** | Semantic integration of heterogeneous data sources | Implementing a data fabric by linking enterprise master data with an ontology |
| **Automated reasoning** | Automatically deriving new knowledge not explicitly defined | Applying it to automated compliance verification and supply-chain anomaly detection |
