# AdmitFlow

**Admissions Management System for Vidyanidhi Institute of Engineering**

AdmitFlow is an institutional admissions system in development to support the process from applicant registration through merit-based selection, seat allotment, and publication of approved results. It is intended to make admissions operations more consistent, transparent, and auditable. The current repository contains an early frontend shell, a Spring Boot application entry point, and local infrastructure configuration; the admissions workflows and backend functionality are not implemented yet.

## Contents

- [Purpose and users](#purpose-and-users)
- [Functional modules](#functional-modules)
- [Admissions rules and decision controls](#admissions-rules-and-decision-controls)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Admissions workflow](#admissions-workflow)
- [Repository structure](#repository-structure)
- [Local development](#local-development)
- [Development status](#development-status)
- [Security and engineering considerations](#security-and-engineering-considerations)

## Purpose and users

Admissions teams coordinate applicant records, academic and identity documents, eligibility, merit ranking, branch preferences, available seats, and allotment rounds. Handling these steps across disconnected records can make it difficult to apply the same rules consistently, track an application, explain an allocation, or publish a result safely.

AdmitFlow is being developed for **Vidyanidhi Institute of Engineering** as an admissions operations system, not as a general student information or student management system. Its intended users are admissions administrators and other authorised admissions personnel. The planned system will support a controlled workflow in which applications are checked against configured admission rules, allotments follow merit and preferences, and only approved results are published.

## Functional modules

The modules below describe the intended product scope. Except for the frontend navigation shell and placeholder pages, these capabilities are planned and should not be taken as implemented functionality.

| Module | Intended purpose | Current state |
| --- | --- | --- |
| Admissions dashboard | Summarise applicant and application counts, admission progress, and operational indicators for an admission cycle. | Placeholder page; no metrics or data integration. |
| Applicant management | Register applicants, maintain identity and academic information, and provide an identifier for tracking each applicant. | Placeholder page; no applicant records or forms. |
| Application management | Receive and manage applications, record up to five ordered branch/course preferences, and track application status. | Placeholder page; no submission or status workflow. |
| Admissions configuration | Set up academic admission cycles, branches and seat capacities, and admission categories and their seat structures. | Placeholder page; no configuration persistence. |
| Document management | Accept applicant document uploads, support verification, and track document status. | Placeholder page; upload and verification are not implemented. |
| Merit list management | Prepare and manage merit rankings based on CET percentile, applying the eligibility and category rules below. | Placeholder page; no ranking engine or merit data. |
| Seat allotment | Allocate seats in merit order using each applicant's preferences, eligible category seats, OPEN seats, and multiple rounds. Support acceptance and betterment processing. | Placeholder page; no allocation engine or round processing. |
| Reporting and publication | Produce merit and cutoff reports, allotment reports, and an approved-round CSV containing exactly one column, `Application Number`. | Placeholder page; no reports or export. |

The dashboard currently links to these module placeholders through the frontend navigation. Their presence in the interface does not imply that the underlying business processes exist.

## Admissions rules and decision controls

The following are stated admissions requirements for the planned system. They describe required behaviour, not rules currently enforced by code.

### Merit order and seat traversal

1. Process applicants in merit order.
2. For each applicant, traverse their branch preferences from first to last.
3. For each preferred branch, check the applicant's eligible category seat before checking an OPEN seat.
4. Treat NT-B, NT-C, NT-D, and VJ as separate categories.
5. An SEBC applicant without a valid validity certificate competes as OPEN until the required validity is submitted.
6. Support multiple allotment rounds, offer acceptance, subsequent-round processing, and betterment under the approved process.

Management quota seats are out of scope. Direct seat allotments and hidden administrative overrides outside the approved merit process are not permitted.

### Tie-breaking and data quality

Apply tie-breakers in this order:

1. Higher CET percentile.
2. Higher Mathematics percentile.
3. Higher Physics percentile.
4. Older date of birth.

If applicants remain tied after these confirmed criteria, do not choose an arbitrary winner. Refer the affected allocation to the designated admissions authority for a documented decision.

HSC marks out of 600 are not CET scores and must not be used to rank applicants for CET merit. Imported records that present these marks in place of CET data must be identified in an import exception report.

### Approval and publication

Allotments must follow the approved merit and seat-allocation process. Reports for public release must be limited to an approved round. The specified downloadable CSV publication has exactly one column, `Application Number`; it must not include additional applicant information.

These controls are intended to support consistent, explainable, and auditable admissions decisions. Approval, audit logging, and publication controls have not yet been implemented.

## Technology stack

The table reflects dependencies and configuration currently declared in the repository. A declared dependency does not by itself mean that the corresponding feature is in use.

| Area | Configured technology | Notes |
| --- | --- | --- |
| Backend | Java 21; Spring Boot 3.5.16; Maven wrapper | Version and Java level are declared in `backend/pom.xml`. |
| Web and application services | Spring Boot Web, Spring Security, Spring Data JPA/Hibernate, Bean Validation, Actuator | Starters are configured. No REST controllers, application security policy, or domain services are present yet. |
| Database and migrations | PostgreSQL JDBC driver; Flyway Core and PostgreSQL database support | PostgreSQL is defined in Compose. No datasource settings or migration scripts are currently present in the backend resources. |
| Frontend | React 18, TypeScript, Vite, React Router | React Router is used for the page routes. |
| Frontend libraries | Axios, React Hook Form, Zod, `@hookform/resolvers`, Lucide React | Declared in `frontend/package.json`; Axios and form/validation libraries are not yet used by the placeholder pages. Lucide React is used by the layout. |
| Frontend quality tools | ESLint and TypeScript | `npm run lint` and `npm run build` scripts are declared. |
| Local infrastructure | Docker Compose, PostgreSQL 17, Redis 7 Alpine | Both services are configured for local development. Redis is not connected to the application. |
| Testing | Spring Boot test dependencies and Testcontainers PostgreSQL | Test scaffolding exists; a passing test run has not been established by this README review. |

## Architecture

The intended architecture separates the staff-facing web interface, admissions processing, and persistent data. Solid arrows below show the current local service definitions; dashed arrows mark application integrations that are planned but not implemented.

```mermaid
flowchart LR
    Staff[Admissions personnel] --> Browser[React and TypeScript frontend]
    Browser -. "REST / JSON - planned; no API calls yet" .-> API[Spring Boot backend]
    API -. "JPA and admissions processing - planned" .-> DB[(PostgreSQL)]
    API -. "Flyway migrations - dependency configured; no migration files yet" .-> DB
    API -. "Optional cache/infrastructure - not integrated" .-> Redis[(Redis)]
    Compose[Docker Compose] --> DB
    Compose --> Redis
```

- **`frontend/`** contains the Vite application, React route setup, shared admissions workspace layout, and module placeholder pages.
- **`backend/`** contains the Spring Boot application entry point, Maven configuration, and test scaffolding. The backend is intended to host REST APIs, validation, access control, and admissions processing; those services are not implemented yet.
- **PostgreSQL** is defined as a local Docker Compose service with a named volume for persistent database files. The backend does not currently have datasource settings or an application schema.
- **Flyway** is a backend dependency intended to manage database schema changes. There are no migration scripts in the repository yet.
- **Redis** is available as a Compose service for possible future caching or infrastructure needs. There is no Redis client dependency or application integration at present.

## Admissions workflow

This is the intended end-to-end process, not a workflow that the current application executes.

```mermaid
flowchart TD
    A[Configure admission cycle, branches, capacities, and categories] --> B[Register applicant]
    B --> C[Submit application and up to five ordered preferences]
    C --> D[Upload and verify documents]
    D --> E[Check eligibility and category validity]
    E --> F[Prepare merit list using CET percentile]
    F --> G{Tie remains after confirmed tie-breakers?}
    G -- Yes --> H[Refer to admissions authority for documented decision]
    H --> I[Process applicants in merit order]
    G -- No --> I
    I --> J[Traverse each applicant's preferences in order]
    J --> K[For each branch: eligible category seat, then OPEN seat]
    K --> L[Review and approve allotment round]
    L --> M[Publish approved results and reports]
    M --> N[Record offer acceptance]
    N --> O{Further round or betterment?}
    O -- Yes --> I
    O -- No --> P[Retain historical admission records]
    E -. "Import exception: HSC marks out of 600 are not CET scores" .-> Q[Exception report]
```

## Repository structure

```text
.
├── backend/
│   ├── .mvn/                         # Maven wrapper configuration
│   ├── mvnw, mvnw.cmd                # Unix and Windows Maven wrapper launchers
│   ├── pom.xml                       # Java, Spring Boot, and dependency configuration
│   └── src/
│       ├── main/java/com/admitflow/  # Spring Boot application entry point
│       ├── main/resources/           # Application properties
│       └── test/java/com/admitflow/  # Context test and Testcontainers scaffolding
├── frontend/
│   ├── public/                       # Static public assets
│   ├── src/
│   │   ├── components/layout/        # Shared admissions workspace shell
│   │   ├── pages/                    # Dashboard and module placeholder pages
│   │   ├── App.tsx                   # Browser routes
│   │   └── main.tsx                  # Frontend entry point
│   ├── package.json                  # Scripts and frontend dependencies
│   ├── package-lock.json             # Locked npm dependency graph
│   ├── vite.config.ts                # Vite configuration
│   └── eslint.config.js              # ESLint configuration
├── docker-compose.yml                # Local PostgreSQL and Redis services
├── .env.example                      # Template for Compose environment variables
├── .gitignore                        # Ignores local secrets and generated files
└── README.md
```

The root `.env` file is local-only and ignored by Git; it should be created from `.env.example` and must never be committed. The frontend's `node_modules/` and the backend's `target/` are generated directories and are not part of the source structure.

## Local development

### Prerequisites

- Git.
- Node.js and npm versions compatible with the Vite version in `frontend/package.json`.
- A Java 21 JDK. Maven is not required separately because the backend Maven wrapper is included.
- Docker with the Docker Compose plugin.

The backend datasource and migrations are not fully configured in the current source, so starting the database containers alone does not complete backend setup.

### Clone and configure environment

```sh
git clone https://github.com/korirvictor/admitflow.git
cd admitflow
```

Create `.env` from the template and replace its placeholder password with a strong local development password:

```powershell
Copy-Item .env.example .env
```

On macOS or Linux:

```sh
cp .env.example .env
```

Do not commit `.env` or publish its password. The `.env` file is read by Docker Compose; Spring Boot does **not** load it automatically.

### Start local infrastructure

From the repository root:

```sh
docker compose up -d postgres redis
docker compose ps
```

PostgreSQL listens on port `5432` by default and Redis on `6379`. PostgreSQL data is stored in the named `admitflow_postgres_data` volume and ordinarily persists when the container is restarted. The container credentials come from `.env`.

### Start the frontend

In a terminal:

```sh
cd frontend
npm ci
npm run dev
```

Vite prints the local URL, normally `http://localhost:5173`. The available routes are `/`, `/applicants`, `/applications`, `/admissions`, `/merit-lists`, `/allotment`, `/documents`, and `/reports`. These routes currently display placeholder pages.

To run the configured frontend checks:

```sh
npm run lint
npm run build
```

### Start the backend

The backend uses the included Maven wrapper. The current `application.properties` sets only the application name; provide datasource settings through Spring's environment-variable binding. For the defaults in `.env.example`, open another PowerShell terminal from the repository root and run:

```powershell
Set-Location backend
$env:SPRING_DATASOURCE_URL = "jdbc:postgresql://localhost:5432/admitflow_db"
$env:SPRING_DATASOURCE_USERNAME = "admitflow_user"
$env:SPRING_DATASOURCE_PASSWORD = ((Get-Content ..\.env | Where-Object { $_ -match '^POSTGRES_PASSWORD=' }) -replace '^POSTGRES_PASSWORD=', '')
.\mvnw.cmd spring-boot:run
```

The password assignment reads the local password without printing it. If the PostgreSQL database name, username, or port is changed in `.env`, update the datasource values to match. On macOS or Linux, use `./mvnw spring-boot:run` and export the corresponding `SPRING_DATASOURCE_*` variables in that shell.

Spring Boot's default web port is `8080`, but no REST endpoints are implemented yet. Backend startup and database-backed tests may need further configuration and migration work; the example commands are a development starting point, not a claim that a complete API is operational.

## Development status

| Area | Present in repository | Not yet implemented or verified |
| --- | --- | --- |
| Frontend | React application bootstrap, responsive workspace layout, navigation, and eight route components. | All route components are placeholder pages; there are no admissions forms, API calls, or data-backed dashboard metrics. |
| Backend | Spring Boot application entry point, configured dependencies, and a basic context-load test scaffold. | No REST controllers, domain models, services, custom authentication/authorization, or admission logic. |
| Database | PostgreSQL service and persistent Docker volume; PostgreSQL and Flyway dependencies are declared. | Backend datasource configuration, schema entities, migration scripts, seed data, and persistence operations. |
| Redis | Redis service is defined in Docker Compose. | Redis dependency, client configuration, and application use. |
| Admissions rules | Requirements are documented in this README. | Eligibility, ranking, tie referral, allocation, approval, audit, and round processing code. |
| Documents and reports | Navigation entries and intended requirements are documented. | Secure upload/storage, verification, cutoff reporting, approved-round export, and the one-column CSV. |
| Tests | Test dependencies, a context test, and Testcontainers configuration are present. | Test execution results and coverage of admissions rules or API behaviour are not established here. |

The backend properties currently contain only `spring.application.name=admitflow-api`. In particular, they do not load the root `.env`, set a datasource, or expose any admission API. The frontend and Compose configuration should therefore be treated as early development scaffolding, not a production-ready system.

## Security and engineering considerations

The following principles are requirements for implementation, not a statement that the controls are already in place:

- **Role-based access:** authenticate staff and restrict applicant data, document review, configuration, approval, and publication functions to authorised roles.
- **Applicant privacy:** collect only necessary information, protect it in transit and at rest, and limit access and retention according to institutional policy.
- **Input and file validation:** validate applicant and academic data; restrict document types, sizes, storage locations, and access; avoid exposing uploaded files publicly.
- **Data integrity:** enforce consistent relationships between applicants, applications, cycles, preferences, categories, capacities, merit results, and allotment rounds.
- **Auditable decisions:** retain a traceable record of ranking inputs, rule outcomes, approvals, exceptions, and any authority decisions on unresolved ties.
- **Controlled administration:** prevent direct allotment or hidden overrides outside the approved merit process; protect changes to admission configuration and published results.
- **Secret handling:** keep local credentials in the ignored `.env` file, use `.env.example` only as a placeholder template, and use an appropriate secret manager for deployed environments.

Spring Security, Bean Validation, JPA, and Actuator dependencies are configured, but custom security policies, validation flows, audit records, and secure document handling have not yet been implemented.
