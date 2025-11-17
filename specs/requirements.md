# Requirements Document: "Cyber-62443-Assure" SaaS Platform

## 1. Introduction & Vision

### 1.1. Problem Statement
The system shall address the slow and challenging adoption of the IEC 62443 standard for Operational Technology (OT) and Industrial Automation and Control Systems (IACS) cybersecurity. It will solve the complexity of the standard, the disconnect between OT and IT-centric GRC tools, and the manual, fragmented processes currently used for compliance and risk assessment.

### 1.2. The C-Suite Problem Statement
*   **For the COO (Chief Operating Officer):** The system shall translate technical cyber-risk into measurable operational risk, connecting cyber-controls directly to the physical processes they protect to ensure operational resilience.
*   **For the CFO (Chief Financial Officer):** The system shall provide an auditable, evidence-backed "Security Case" that quantifies risk, allowing the CFO to move from reactive capital expenditure to a planned, risk-based operational expenditure model.
*   **For the CTO / Chief Transformation Officer:** The system shall enable secure digital transformation (Industry 4.0) by using the IEC 62443 standard to create a secure-by-design foundation for deploying new technologies.

### 1.3. Proposed Solution
The system shall be a web-based, multi-tenant SaaS platform, "Cyber-62443-Assure," designed as a "workshop" tool for specialist cybersecurity consultants (Facilitators). It will provide a guided, collaborative environment that walks users through the entire IEC 62443 lifecycle, from initial risk assessment to a final, evidence-backed "Security Case."

## 2. Personas

### 2.1. User Persona Matrix
| Persona | Role | Primary Goal |
|---|---|---|
| Sam (SysAdmin) | Platform Administrator | Manage platform health, tenants, billing, and system-wide credentials. |
| Dr. Aris (Facilitator) | Cybersecurity Consultant | Efficiently guide clients through the 62443-3-2 RA process and generate a final report. |
| Marcus (Client) | Asset Owner (Plant Manager) | Understand risk, achieve a target SL-T, and get a report for the auditor. |
| Eva (Client) | Product Supplier (R&D Lead) | Certify a new PLC to 62443-4-2 by proving the development lifecycle meets 62443-4-1. |

### 2.2. Buyer Persona Matrix
| Persona | Role | Primary Goal | Key Value Proposition |
|---|---|---|---|
| Mr. James (COO) | Chief Operating Officer | Keep the plant running; ensure production targets and safety. | **Operational Resilience.** The platform visually maps cyber-controls to physical assets, proving resilience. |
| Ms. Anya (CFO) | Chief Financial Officer | Optimize capital; reduce financial risk; justify all spending. | **Quantifiable Risk & Optimized Spend.** The "Security Case" provides an evidence-based report for auditors and insurers. |
| Dr. Evans (CTO) | Chief Transformation Officer | Digitze the factory (Industry 4.0); increase efficiency. | **Secure Innovation.** The platform provides the framework to build secure "landing zones" for new IIoT projects. |

## 3. System Features & Workflow

### 3.1. General Workflow
The system shall guide users through the IEC 62443 lifecycle using a visual "you are here" map. The workflow will be divided into two main tracks:
*   **Track A:** The System Lifecycle (for Asset Owners)
*   **Track B:** The Product Lifecycle (for Product Suppliers)

### 3.2. Module 1: Project Scoping & Initial Risk Assessment (HARA)
*   The system shall allow users to define the System under Consideration (SuC).
*   The system shall provide a UI to ingest existing safety analyses (FMEA, HAZOP) to define impact categories and severity.
*   The system shall facilitate a real-time collaborative workshop to conduct the High-Level Risk Assessment (HARA).

### 3.3. Module 2: Threat Modeling & ZCR (The Canvas)
*   The system shall provide a collaborative, real-time canvas based on React Flow for threat modeling and partitioning the SuC into Zones and Conduits (ZCR).
*   **Engineering Artifact Ingestion:** The system shall allow Facilitators to upload and overlay customer engineering diagrams (e.g., P&IDs, network diagrams) as a static background layer on the canvas.
*   The system shall provide AI-assisted threat elicitation, suggesting threats from frameworks like MITRE ATT&CK for ICS.

### 3.4. Module 3: The IACS Asset Register (CMDB)
*   The system shall include a comprehensive asset register (CMDB) for IACS assets, with an OT/ICS-specific data model.
*   The asset register schema shall include a `document_reference` field (JSONB) to link assets to their visual representation on uploaded engineering diagrams, including file name and (x,y) coordinates.

### 3.5. Module 4: Detailed Risk & Requirements Mapping
*   The system shall feature a "Requirements Engine" that generates CSET-style checklists of all technical System Requirements (SRs) and Component Requirements (CRs) needed to meet a given Security Level Target (SL-T).

### 3.6. Module 5: Management System & Lifecycle (CSMS & SDL)
*   The system shall provide guided questionnaires for establishing an organizational Cyber Security Management System (CSMS) based on 62443-2-1.
*   The system shall provide a guided workflow for the Secure Development Lifecycle (SDL) as defined in 62443-4-1 for product suppliers.

### 3.7. Module 6: The "Evidence Locker" & Security Case
*   The system shall function as a centralized "Evidence Locker," allowing users to upload and link auditable evidence to specific requirements.
*   The system shall track and display the gap between Target (SL-T), Capability (SL-C), and Achieved (SL-A) Security Levels.
*   **Executive Reporting:** The system shall generate one-click, C-suite-ready reports:
    *   **CFO Report:** A financial risk matrix translating the SL-T vs. SL-A gap analysis into a recommended budget.
    *   **COO Report:** A visual map showing critical physical processes and the cyber-controls protecting them.
    *   **CTO Report:** A roadmap highlighting which zones are secure and ready for new digital transformation projects.

### 3.8. Platform Admin Console
*   The system shall have a secure admin console for managing organizations, users, and API credentials.
*   The admin console shall allow the SysAdmin to configure which AI models from OpenRouter.ai are used for different platform functions (e.g., chat, embedding, summarization).

## 4. Non-Functional Requirements

### 4.1. Collaboration
*   The system shall support real-time, multi-user collaboration on the threat modeling canvas and other workshop modules.
*   The system shall provide contextual, in-app commenting (@mentions, emoji reactions) on canvas elements and requirements.

### 4.2. Control & Gating
*   The system shall enforce a Facilitator-centric workflow. Clients can "submit" work for review, but only the Facilitator persona can "approve" and advance a project to the next phase.

### 4.3. Technology Stack
*   **Frontend:** Next.js with shadcn/ui and Tailwind CSS.
*   **Canvas:** React Flow.
*   **Databases:**
    *   **Postgres:** System of Record for structured data.
    *   **Neo4j:** Relationship Engine for the IACS graph model.
    *   **Qdrant:** Knowledge Engine for vector search (GraphRAG).
*   **Real-time:** Supabase Realtime.
*   **AI:** OpenRouter.ai for flexible LLM access.
