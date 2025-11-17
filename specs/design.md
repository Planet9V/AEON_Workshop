# Design Document: "Cyber-62443-Assure" SaaS Platform

## 1. System Architecture

### 1.1. Architectural Philosophy: Polyglot Persistence for GraphRAG
The system will be built on a Polyglot Persistence architecture, using the right database for the right job to support a sophisticated GraphRAG AI capability.

*   **Postgres:** The primary "System of Record" for all structured, relational data that requires high integrity and ACID compliance. This includes user accounts, organizations, projects, and the core asset register.
*   **Neo4j:** The "Relationship Engine." The IACS model, with its complex many-to-many relationships between assets, threats, zones, and controls, will be stored and queried as a graph.
*   **Qdrant:** The "Knowledge Engine." This vector database will store embeddings of unstructured text (IEC 62443 standards, MITRE ATT&CK threats, user-uploaded evidence) to enable high-performance semantic search.

### 1.2. Application Stack
*   **Frontend:** A "thick client" single-page application (SPA) built with **Next.js** (App Router).
    *   **UI Library:** **shadcn/ui** and **Tailwind CSS** for rapid development of a modern, accessible user interface.
    *   **Deployment:** The frontend will be deployed on a serverless platform like **Vercel**.
*   **Backend:** A Node.js backend built with a modern web framework, likely **Express.js**, as suggested by the spec-driven generator's dependencies. It will expose a RESTful API for the frontend.
*   **Real-time Service:** Real-time multi-user collaboration (e.g., for the threat modeling canvas) will be handled by a managed WebSocket service. **Supabase Realtime** will be used to leverage the existing Postgres infrastructure, providing presence, broadcast, and database change listening capabilities.

## 2. Data Model & Schema

### 2.1. Postgres Schemas
*   **`organizations`**: Manages tenant data for consulting firms.
*   **`users`**: Manages user accounts and persona-based roles (PBAC).
*   **`projects`**: Manages individual client assessment projects.
*   **`asset_register`**: The core CMDB for IACS assets.
    *   `asset_id` (UUID, PK)
    *   `project_id` (UUID, FK)
    *   `zone_id` (UUID, FK)
    *   `name` (TEXT)
    *   `asset_type` (ENUM: 'ED', 'HD', 'ND', 'SA')
    *   `manufacturer` (TEXT)
    *   `model` (TEXT)
    *   `ip_address` (INET)
    *   `safety_impact` (INT)
    *   `criticality` (ENUM: 'Business', 'Safety', 'Security')
    *   `sl_c` (INT)
    *   `document_reference` (JSONB): Stores `{ "file": "P_ID.pdf", "page": 3, "x": 450, "y": 120 }` to link the asset to a visual diagram.
*   **`requirements_library`**: Pre-loaded with all SRs from 62443-3-3 and CRs from 62443-4-2.
*   **`evidence_locker`**: Stores metadata and links for uploaded evidence.
*   **`comments`**: Stores contextual comments for various system elements.

### 2.2. Neo4j Graph Model
*   **Node Labels:** `:Project`, `:Asset`, `:Zone`, `:Threat`, `:Control`, `:Evidence`.
*   **Relationships:**
    *   `(:Asset)-[:LOCATED_IN]->(:Zone)`
    *   `(:Zone)-[:CONNECTED_TO]->(:Zone)` (via a Conduit)
    *   `(:Threat)-[:TARGETS]->(:Asset)`
    *   `(:Control)-[:MITIGATES]->(:Threat)`
    *   `(:Evidence)-[:PROVES]->(:Control)`

### 2.3. Qdrant Vector Collections
*   **`iec_62443_standards`**: Embeddings of every requirement and guidance paragraph.
*   **`mitre_attck_ics`**: Embeddings of all ICS tactics, techniques, and procedures.
*   **`project_evidence`**: Embeddings of user-uploaded evidence text for semantic search.

## 3. Module Design

### 3.1. Module 2: Threat Modeling Canvas
*   The canvas will be implemented using the **React Flow** library.
*   Each node and edge drawn on the canvas will have a 1:1 mapping to a node and relationship in the Neo4j database, ensuring the visual model is always synchronized with the data model.
*   The "Engineering Artifact Ingestion Layer" will be a feature that allows a static image (PDF, VSdx converted to PNG/JPG) to be set as the background of the React Flow canvas. The coordinates for the `document_reference` field in the asset register will be captured from this canvas.

### 3.2. AI Facilitation Architecture (GraphRAG)
The AI system will follow a three-step retrieval pipeline:
1.  **Vector Search (Qdrant):** A user prompt is converted to an embedding and used to find the most semantically similar documents (e.g., specific 62443 requirements, MITRE threats) from the Qdrant collections.
2.  **Graph Traversal (Neo4j):** The results from Qdrant (e.g., `sr_id`s, `mitre_id`s) are used as "seed points" to query the Neo4j graph, exploring the context and relationships of those items within the specific project.
3.  **LLM Generation (OpenRouter):** The structured context retrieved from both Qdrant and Neo4j is compiled into a detailed prompt and sent to the configured Chat Facilitator LLM via the **OpenRouter.ai API**. The LLM then generates a helpful, context-aware response for the user.

## 4. UI/UX Design
*   The UI will be built with a "dense, engineering style" using `shadcn/ui`.
*   A primary navigation element will be a visual "you are here" workflow map.
*   The system will use explicit "state-gating" UI to enforce the Facilitator-led approval workflow. Client personas will see a "Submit for Review" button, while the Facilitator will see "Approve & Advance" and "Reject with Comments" buttons.
