# Project Architecture Guidelines

This document outlines the modular, domain-driven project structure for our REST APIs. It establishes strict separation of concerns, clear dependency boundaries, and guidelines for managing both domain-scoped and globally applied policies.

---

## 1. Directory Overview

```text
src/
├── apps/
│   ├── auth/
│   │   ├── flows/
│   │   │   ├── endpoints/
│   │   │   ├── features/
│   │   │   ├── operations/
│   │   │   └── entities/
│   │   ├── utilities/
│   │   │   ├── types/
│   │   │   ├── constants/
│   │   │   ├── helpers/
│   │   │   └── interfaces/
│   │   └── policies/
│   │       ├── guards/
│   │       ├── middlewares/
│   │       ├── interceptors/
│   │       └── filters/
│   └── [domain]/             # (e.g., users, billing, notifications)
├── common/
│   ├── configs/
│   ├── decorators/
│   ├── errors/
│   └── database/
├── app.module.ts             # Root orchestrator & global bindings
└── main.ts                   # Runtime bootstrap
```

---

## 2. Layer Definitions & Responsibilities

Each domain within `src/apps/[domain]/` is organized into three core divisions:

### A. The Execution Core (`flows/`)

The `flows/` directory encapsulates all runtime execution and state transitions.

| Subdirectory      | Responsibility                           | Rules & Boundaries                                                                                                                                                                                     |
| :---------------- | :--------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`endpoints/`**  | Transport & Delivery (HTTP/Controllers)  | • Extracts parameters, headers, and request bodies.<br>• Validates payloads using DTOs/schemas.<br>• Delegates directly to a feature.<br>• **No business logic or database queries.**                  |
| **`features/`**   | High-Level Use Cases (Application Layer) | • Coordinates multi-step domain workflows (e.g., `RegisterUserFeature`).<br>• Manages transactions and orchestrates side effects.<br>• Composes one or more `operations`.                              |
| **`operations/`** | Atomic Units of Work (Domain/Data Layer) | • Single-responsibility tasks (e.g., hash password, create refresh token).<br>• Protocol-agnostic (no HTTP `Request`/`Response` references).<br>• Can be invoked by features, workers, or CLI scripts. |
| **`entities/`**   | Persistence & Data Modeling              | • ORM schema mappings (TypeORM, Prisma, etc.).<br>• Defines relations, column types, and indexes.<br>• Contains no business orchestration logic.                                                       |

### B. Static Contracts & Tooling (`utilities/`)

The `utilities/` directory contains deterministic, static, or pure elements scoped specifically to the module.

- **`types/`**: Module-specific TypeScript type aliases, union types, and mapping definitions.
- **`constants/`**: Immutable configuration tokens, role names, and static lookup tables.
- **`helpers/`**: Pure, deterministic functions without side effects (e.g., token parsing, string sanitization).
- **`interfaces/`**: Abstractions and contracts for dependency inversion (e.g., hashing adapters, token providers).

### C. Boundary & Lifecycle Hooks (`policies/`)

The `policies/` directory governs incoming and outgoing traffic around the endpoints.

- **`guards/`**: Access control, authentication, and permission verification.
- **`middlewares/`**: Request pre-processing (headers, cookies, correlation IDs).
- **`interceptors/`**: Pre/post execution wrappers (response formatting, caching, performance logging).
- **`filters/`**: Exception capture and error serialization to prevent internal leakages.

---

## 3. Dependency Rules

To maintain high cohesion and low coupling:

```text
[ endpoints ]  ──>  [ features ]  ──>  [ operations ]  ──>  [ entities ]
      │                    │                    │
      └────────────────────┴────────────────────┴───────────> [ utilities / policies ]
```

1. **Unidirectional Flow:**
   - Endpoints call Features.
   - Features orchestrate Operations.
   - Operations interact with Entities and Repositories.
2. **Horizontal Isolation:**
   - Code in `apps/billing` should not reach into `apps/auth/flows/operations` directly.
   - Cross-domain interaction should occur via designated public feature contracts, shared events, or interfaces.
3. **Common Layer Independence:**
   - `common/` must **never** import from `apps/`.
   - Any `apps/[domain]` can import from `common/`.

---

## 4. Handling Globally Applied, Domain-Specific Policies

Certain policies (e.g., `AuthGuard`, token parsers) must run globally across every route, but their business logic belongs strictly inside a specific domain (such as `apps/auth`).

### Recommended Pattern: Module-Owned, Globally Bound

Keep the policy in the owning domain, export its dependencies, and bind it globally at the application root using Dependency Injection (`APP_GUARD`, `APP_INTERCEPTOR`, or `APP_FILTER`).

```text
apps/auth/policies/guards/auth.guard.ts  ──(Exported by AuthModule)──>  Bound in app.module.ts
```

- Step 1: Implement the Guard in `apps/auth/policies/guards/`
- Step 2: Provide the Opt-Out Decorator in `common/`
- Step 3: Register Globally in `app.module.ts`
---

## 5. Development Checklist for New Features

When creating a new endpoint or feature:

1. **Define Entities:** Add/update schema in `flows/entities/`.
2. **Define Utilities:** Declare DTO interfaces and payload shapes in `utilities/interfaces/` or `utilities/types/`.
3. **Build Operations:** Implement atomic logic in `flows/operations/`.
4. **Assemble Feature:** Compose the operations in `flows/features/`.
5. **Expose Endpoint:** Map the route, status codes, and permissions in `flows/endpoints/`.
6. **Apply Policies:** Attach domain-level guards, validators, or filters in `policies/` if not globally configured.
