---
title: Web 3.0
weight: 6
---

# Web 3.0
**The Decentralized Internet Paradigm**

## 1. Overview of Web 3.0, the Next-Generation Internet Where Users Directly Own and Control Their Data and Assets Through Decentralization

```mermaid
flowchart LR
    A["Web 1.0/2.0 —<br/>locked into centralized platforms,<br/>no data ownership"] --"Blockchain, decentralization,<br/>smart contracts"--> B["Web 3.0 —<br/>a user-sovereign internet"] --"DeFi, NFT, DAO,<br/>DApp ecosystem"--> C["A trust-based<br/>digital economy"]

    style A fill:#FFEBEE,stroke:#D32F2F,color:#000
    style B fill:#E3F2FD,stroke:#1976D2,color:#000
    style C fill:#E8F5E9,stroke:#388E3C,color:#000
```

**Definition**: A **decentralized** internet paradigm built on blockchain technology that operates without centralized servers or platforms. Users directly own and control their own data, digital assets, and identity, and smart contracts enable trustless automatic transactions — a next-generation web structure.

**Characteristics**:
**(Decentralization)** Operates via P2P networks and blockchain rather than relying on any single company or server.
**(Token economy)** Incentivizes participants through cryptocurrency, NFTs, and governance tokens.
**(Self-Sovereign Identity, SSI)** Manages digital identity via DID (decentralized identifiers) without dependence on any platform.

**Comparing the Evolution of the Web**

| Category | Web 1.0 | Web 2.0 | Web 3.0 |
|---|---|---|---|
| **Era** | 1990s | 2000s– | 2020s– |
| **Characteristic** | Read-only | Read-write (participation) | Read-write-own |
| **Data** | Static HTML | Centralized platforms | Blockchain-distributed |
| **Representative services** | Portals, news sites | Facebook, YouTube | DeFi, NFT, DAO |
| **Basis of trust** | Trust in the server | Trust in the platform | Trust in code and mathematics |

---

## 2. Core Structure of Web 3.0

### A. Core Technologies of Web 3.0

```mermaid
flowchart TD
    subgraph R1["　"]
        direction LR
        T1["Blockchain layer<br/>Layer 1: Ethereum, Solana<br/>Layer 2: Polygon, Optimism<br/>Distributed ledger, consensus mechanism"]
        T2["Smart contracts<br/>Self-executing code —<br/>runs automatically once<br/>conditions are met — Solidity, Vyper"]
    end
    subgraph R2["　"]
        direction LR
        T3["Decentralized Identity (DID)<br/>Self-Sovereign Identity —<br/>platform-independent identity proof —<br/>W3C DID standard"]
        T4["Distributed storage<br/>IPFS, Arweave —<br/>content-addressed storage<br/>with no central server"]
    end

    style T1 fill:#E3F2FD,stroke:#1976D2,color:#000
    style T2 fill:#F3E5F5,stroke:#7B1FA2,color:#000
    style T3 fill:#FFF3E0,stroke:#F57C00,color:#000
    style T4 fill:#E8F5E9,stroke:#388E3C,color:#000
    style R1 fill:none,stroke:none
    style R2 fill:none,stroke:none
```

| Core Technology | Role | Representative Implementation |
|---|---|---|
| **Blockchain (Layer 1/2)** | Basis for decentralized transactions and immutable data recording | Ethereum, Solana, Polygon, Arbitrum |
| **Smart contracts** | Intermediary-free automatic execution of contracts and logic | Solidity, OpenZeppelin, Hardhat |
| **Wallet** | Manages digital assets and identity via a private key | MetaMask, WalletConnect, Phantom |
| **DID/SSI** | Self-sovereign identity independent of any platform | W3C DID, DIF, Microsoft ION |
| **Distributed storage** | Content-addressed decentralized file storage | IPFS, Arweave, Filecoin |
| **Oracle** | Supplies external data to the blockchain | Chainlink, Band Protocol |

---

### B. Decentralized Applications

```mermaid
flowchart LR
    subgraph DEFI["DeFi (Decentralized Finance)"]
        direction TB
        D1["DEX<br/>Decentralized exchange —<br/>Uniswap, dYdX"]
        D2["Lending<br/>Collateralized loans/deposits —<br/>Aave, Compound"]
    end

    subgraph NFT_DAO["NFT / DAO"]
        direction TB
        N1["NFT<br/>Digital asset ownership —<br/>OpenSea, Blur"]
        N2["DAO<br/>Decentralized autonomous<br/>organization — MakerDAO, Uniswap DAO"]
    end

    subgraph DAPP["DApp Infrastructure"]
        direction TB
        A1["GameFi<br/>P2E game economy —<br/>Axie, StepN"]
        A2["SocialFi<br/>Decentralized social media —<br/>Lens Protocol"]
    end

    DEFI --- NFT_DAO --- DAPP

    style DEFI    fill:#E3F2FD,stroke:#1976D2,color:#1E3A5F
    style NFT_DAO fill:#F3E5F5,stroke:#7B1FA2,color:#4A148C
    style DAPP    fill:#E8F5E9,stroke:#388E3C,color:#1B5E20
```

| Application | Concept | Key Characteristic |
|---|---|---|
| **DeFi** | Financial services (lending, trading, deposits) without a bank or broker | Smart-contract-based automation, TVL (Total Value Locked) metric |
| **NFT** | Blockchain-based proof of unique ownership of a digital asset | Non-fungible ownership, copyright/content monetization |
| **DAO** | An autonomous organization run by token-based on-chain voting | Governance-token holders participate in protocol decisions |
| **GameFi** | Turns in-game assets into real value via NFTs/tokens | Play-to-Earn (P2E), a fusion of gaming and finance |
| **SocialFi** | Decentralized social media where users capture content revenue directly | User-sovereign social media without an algorithm or platform intermediary |

---

## 3. Expected Benefits and Application of Web 3.0 Technology

| Category | Key Expected Benefits | Application and Practical Approach |
|---|---|---|
| **Data sovereignty** | Individuals directly own and control their own data | DID-based authentication provides identity portability across services |
| **Financial inclusion** | Access to financial services without a bank account | DeFi protocols reduce the cost of overseas remittances and microloans |
| **Digital asset economy** | NFTs let creators monetize directly and earn resale royalties | Tokenizing digital assets in gaming, media, and real estate |
| **Public sector/enterprise** | Improves trust in blockchain-based supply chains, voting, and certification | Applied to e-government DID, supply-chain tracking, and medical-data sharing |
