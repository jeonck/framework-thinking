---
title: TDD / BDD
weight: 5
---

# TDD / BDD
**Test-Driven Development & Behavior-Driven Development**

## 1. Overview of TDD/BDD: Development Methodologies That Drive Design and Build In Quality by Writing Tests First

```mermaid
flowchart LR
    A["Tests added<br/>after the code is written<br/>(quality lags, fragile to regression)"] --"Write tests first<br/>to drive design"--> B["Red-Green-Refactor<br/>short repeating cycle"] --"Behavior specification<br/>(Given-When-Then)"--> C["Early defect detection<br/>improved design quality"]

    style A fill:#FFEBEE,stroke:#D32F2F,color:#000
    style B fill:#E3F2FD,stroke:#1976D2,color:#000
    style C fill:#E8F5E9,stroke:#388E3C,color:#000
```

**Definition**:
- **TDD (Test-Driven Development**): A development methodology that **writes a failing unit test first**, before the implementation code, then implements the minimal code to pass the test, then refactors — repeating this Red-Green-Refactor cycle.
- **BDD (Behavior-Driven Development**): Extends TDD by **specifying a system's behavior from a business perspective**, using Given-When-Then scenario language to build shared understanding among developers, QA, and business.

**Characteristics**:
**(Acts as a design spec**) Tests double as a specification, ensuring requirements and implementation stay consistent.
**(Early defect detection**) A short feedback loop (within minutes) catches and fixes defects **early**, curbing technical debt.
**(A refactoring safety net**) Test code acts as a safety net for refactoring, preserving existing behavior during structural improvement.

---

## 2. Core Structure of TDD/BDD

### a. The Red-Green-Refactor Cycle

```mermaid
flowchart TD
    RED["RED<br/>write a failing test<br/>no implementation yet<br/>confirm the test fails"]
    GREEN["GREEN<br/>write the minimal code<br/>to pass the test<br/>pass it quickly"]
    REF["REFACTOR<br/>improve code quality<br/>remove duplication, clean structure<br/>tests still pass"]

    RED -->|"Write implementation code"| GREEN
    GREEN -->|"Improve the code"| REF
    REF -->|"Write the next test"| RED

    style RED   fill:#dc3545,stroke:#c82333,color:#fff
    style GREEN fill:#28a745,stroke:#218838,color:#fff
    style REF   fill:#E3F2FD,stroke:#1976D2,color:#000
```

| Stage | Purpose | Core Principle |
|---|---|---|
| **RED (fail**) | Specify the requirement as a test before implementation | New feature work starts only once the test fails |
| **GREEN (pass**) | Minimal implementation that passes the test | The goal is to pass, even if imperfect |
| **REFACTOR (improve**) | Remove duplication, improve naming, clean up structure | Improve code quality while keeping tests passing |

**The 3 Rules of TDD (Uncle Bob**)

| Rule | Description |
|---|---|
| **Rule 1** | You may not write production code until you have written a failing unit test |
| **Rule 2** | You may not write more of a test than is sufficient to fail, or fail to compile |
| **Rule 3** | You may not write more production code than is sufficient to pass the currently failing test |

---

### b. The Given-When-Then Scenario (Linked to BDD)

```mermaid
flowchart LR
    subgraph GWT["Given-When-Then Structure"]
        direction TB
        GIV["Given (precondition)<br/>defines the system's initial state<br/>sets up the environment before the test"]
        WEN["When (action)<br/>a specific action by the<br/>user or system, execute the behavior under test"]
        THN["Then (result)<br/>verify the expected<br/>result/state, confirm the system's response"]
        GIV --> WEN --> THN
    end

    subgraph TOOLS["BDD Tools"]
        direction TB
        T1["Cucumber<br/>(Gherkin language)"]
        T2["JBehave<br/>(Java BDD)"]
        T3["Behave<br/>(Python BDD)"]
        T4["Jest + Describe<br/>(JS/TS BDD)"]
    end

    GWT --> TOOLS

    style GIV  fill:#E3F2FD,stroke:#1976D2,color:#000
    style WEN  fill:#FFF3E0,stroke:#F57C00,color:#000
    style THN  fill:#E8F5E9,stroke:#388E3C,color:#000
    style TOOLS fill:#F3E5F5,stroke:#7B1FA2,color:#4A148C
```

**Example Given-When-Then Scenario**

```
Feature: Online shopping cart

  Scenario: Add a product to the cart
    Given the customer is logged in
    And   the product "Laptop" has 5 units in stock
    When  the customer adds 1 unit of "Laptop" to the cart
    Then  the cart should contain 1 unit of "Laptop"
    And   the stock should be 4
```

| Component | Role | TDD Counterpart |
|---|---|---|
| **Given** | Sets the test precondition/initial state | `@Before` / `setUp()` |
| **When** | Executes the action under test | Invoking the method under test |
| **Then** | Verifies the expected result (assertion) | `assertEquals()` / `assertThat()` |
| **And / But** | Additional description of conditions/results | Chains multiple Given/When/Then |

**TDD vs. BDD Comparison**

| Comparison | TDD | BDD |
|---|---|---|
| **Perspective** | Developer-centered (unit functionality) | Business-behavior-centered (scenarios) |
| **Written in** | Programming language (Java, Python) | Gherkin, close to natural language |
| **Collaborators** | Among developers | Developers, QA, and business together |
| **Test unit** | Method/class level | User scenario (Feature) level |
| **Representative tools** | JUnit, pytest, Jest | Cucumber, JBehave, Behave |

---

## 3. Expected Benefits and Application of TDD/BDD

| Category | Expected Benefits | Application and Practical Use |
|---|---|---|
| **Built-in quality** | Early defect detection minimizes fix cost (the 1:10:100 rule) | Set up an automatic TDD test-execution gate in the CI pipeline |
| **Better design** | Testable code naturally drives single responsibility and low coupling | Build a TDD-based safety net before restructuring legacy code |
| **Stronger collaboration** | BDD scenarios build shared understanding among business, dev, and QA | Define acceptance criteria as Given-When-Then during sprint planning |
| **Regression prevention** | Automated test code continuously serves as regression testing | Automatically run the full test suite in the CD pipeline |
