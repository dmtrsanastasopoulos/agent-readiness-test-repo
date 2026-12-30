# Agent Readiness Test Repo

Small repository used to test repository ingestion.

## Greeting usage

Import `greet` from `src/index.ts` to create a personalized greeting.

```ts
import { greet } from "./src/index.ts";

greet("Ada");              // "Hello, Ada!"
greet("  Ada Lovelace  "); // "Hello, Ada Lovelace!"
greet("");                 // "Hello, stranger!"
greet("   ");              // "Hello, stranger!"
```

The function trims surrounding whitespace and preserves spaces within a name. Empty and whitespace-only names receive a friendly fallback greeting.
