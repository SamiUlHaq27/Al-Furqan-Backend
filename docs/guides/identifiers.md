# Identifiers

## 1. Identifier & Casing Standards

* **Files (`kebab-case` with mandatory role sub-extensions)**
  * **Rule:** All file names must be written in lowercase letters separated by dashes. Every file must include a role-specific sub-extension before the file extension (`.<role>.ts`) that explicitly identifies its architectural responsibility.
  * **Examples:** `auth.controller.ts`, `register-user.feature.ts`, `user.entity.ts`, `jwt-auth.guard.ts`, `auth-token-extractor.middleware.ts`.

* **Classes (`PascalCase` with mandatory role suffix)**
  * **Rule:** Class names must follow `PascalCase` and explicitly append their structural type/role at the end of the identifier.
  * **Examples:** `UserEntity`, `RegisterUserFeature`, `VerifyTokenOperation`, `AuthController`, `JwtAuthGuard`, `GlobalExceptionFilter`.

* **Variables (`snake_case`)**
  * **Rule:** All local variables, class properties, instantiated dependencies, and parameters must be written in lowercase letters joined by underscores.
  * **Examples:** `user_id`, `access_token`, `auth_repository`, `user_record`, `session_payload`.

* **Functions & Methods (`camelCase`)**
  * **Rule:** Class methods, standalone helper functions, and procedure handlers must follow standard `camelCase` and begin with an action verb.
  * **Examples:** `validatePassword()`, `issueTokenPair()`, `findUserByEmail()`, `executeAuthentication()`.

* **Constants (`UPPER_SNAKE_CASE`)**
  * **Rule:** Immutable tokens, configuration values, static lookup tables, error codes, and cache key prefixes must be written in uppercase letters separated by underscores.
  * **Examples:** `DEFAULT_TOKEN_TTL`, `AUTH_ERROR_CODES`, `MAX_LOGIN_ATTEMPTS`, `PUBLIC_ROUTE_KEY`.

## 2. Architectural Role Sub-Extensions & Class Suffixes

Every structural category maps directly to a matching sub-extension and class suffix:

* **Entities (`flows/entities/`)**
  * **Sub-Extension:** `.<name>.entity.ts`
  * **Class Suffix:** `*Entity`
  * **Purpose:** Represents persistence schemas, database table columns, relations, and index definitions (e.g., `user.entity.ts` defines `UserEntity`).

* **Operations (`flows/operations/`)**
  * **Sub-Extension:** `.<name>.operation.ts`
  * **Class Suffix:** `*Operation`
  * **Purpose:** Encapsulates atomic, single-responsibility units of domain logic, queries, or state mutations with zero HTTP awareness (e.g., `hash-password.operation.ts` defines `HashPasswordOperation`).

* **Features (`flows/features/`)**
  * **Sub-Extension:** `.<name>.feature.ts`
  * **Class Suffix:** `*Feature`
  * **Purpose:** Orchestrates complete use-case workflows by coordinating multiple operations, handling transactions, and dispatching side effects (e.g., `authenticate-user.feature.ts` defines `AuthenticateUserFeature`).

* **Endpoints / Controllers (`flows/endpoints/`)**
  * **Sub-Extension:** `.<name>.controller.ts`
  * **Class Suffix:** `*Controller`
  * **Purpose:** Defines transport routes, binds HTTP verbs, maps status codes, and extracts input payloads (e.g., `auth.controller.ts` defines `AuthController`).

* **Data Transfer Objects (`flows/endpoints/dtos/`)**
  * **Sub-Extension:** `.<name>.dto.ts`
  * **Class Suffix:** `*Dto`
  * **Purpose:** Defines validation contracts, parsing rules, and schema definitions for incoming requests and serialized responses (e.g., `login-request.dto.ts` defines `LoginRequestDto`).

* **Guards (`policies/guards/`)**
  * **Sub-Extension:** `.<name>.guard.ts`
  * **Class Suffix:** `*Guard`
  * **Purpose:** Enforces boundary security, role and permission evaluations, and token authenticity before hitting route handlers (e.g., `jwt-auth.guard.ts` defines `JwtAuthGuard`).

* **Middlewares (`policies/middlewares/`)**
  * **Sub-Extension:** `.<name>.middleware.ts`
  * **Class Suffix:** `*Middleware`
  * **Purpose:** Handles low-level HTTP stream inspection, request tracking headers, IP validation, and raw cookie parsing prior to routing (e.g., `correlation-id.middleware.ts` defines `CorrelationIdMiddleware`).

* **Interceptors (`policies/interceptors/`)**
  * **Sub-Extension:** `.<name>.interceptor.ts`
  * **Class Suffix:** `*Interceptor`
  * **Purpose:** Wraps execution lifecycle hooks to manage response transformation, envelope wrappers, performance profiling, and caching headers (e.g., `response-envelope.interceptor.ts` defines `ResponseEnvelopeInterceptor`).

* **Filters (`policies/filters/`)**
  * **Sub-Extension:** `.<name>.filter.ts`
  * **Class Suffix:** `*Filter`
  * **Purpose:** Intercepts domain and framework exceptions to convert them into predictable, standardized client error envelopes (e.g., `auth-exception.filter.ts` defines `AuthExceptionFilter`).