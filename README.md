# Smart Customer Support Management System

Full-stack dual-database architecture modeling a customer support ticketing, AI recommendation, and resolution workflow across **Oracle SQL/PL-SQL** and **Neo4j Graph Database (Aura)**, paired with a live **Node.js + Express** operations console.

## Architecture Comparison

| Aspect | Relational Model (`01_oracle_rdbms`) | Property Graph (`02_neo4j_graph`) |
| :--- | :--- | :--- |
| **Schema** | 12 tables, 12 foreign keys, 2 junction tables, composite keys | 10 node labels, 10 relationship types, native list properties (`phones`, `skills`) |
| **Integrity** | `CHECK` constraints + 5 triggers + `SUPPORT_PKG` PL/SQL package | 7 uniqueness constraints + typed directed relationships |
| **Multi-Hop Queries** | 4-table `JOIN` (`CUST → TICKET → AGENT → DEPT`) | Single pattern `(:Customer)-[:RAISED]->(:Ticket)-[:ASSIGNED_TO]->(:Agent)-[:WORKS_IN]->(:Department)` |
| **Scale Loaded** | Normalized relational records | 37 nodes, 41 relationships on Neo4j Aura |

## Running the Live Neo4j Web Console

```bash
cd 03_support_portal_app
cp .env.example .env
npm install
npm start
