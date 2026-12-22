<!-- EVIDENCE:START -->

## Evidence

This repository maintains its domain model, OpenAPI contracts, and Bruno acceptance suite under `.evidence/`. Treat it as just-in-time reference context, not required startup reading.

- Do not recursively scan or preload `.evidence/` at task start. Avoid preloading `.evidence/acceptance/evidence-acceptance.json` or `.evidence/cache/`.
- Start at `.evidence/INDEX.md` and choose a task in `.evidence/delivery/implementation/tasks.md` or a capability card in `.evidence/delivery/implementation/manifest.json`. Read its operation excerpts for client inputs, rules and prerequisites for service implementation, or instances and obligations for testing.
- Follow operation pointers, model sources and instance references from the card. For a live snapshot use `evidence context <operationId> --audience full` or select `frontend`, `backend` or `testing`.
- Use the current OpenAPI contract and service reports. Bruno replay covers only its mapped assertions. Keep UI tests in the client project. Never run live checks during export or saving. When changing endpoints, run only affected slices (C ∪ D) before wider gates.
- Do not hand-edit generated files under `.evidence/delivery/` or `.evidence/acceptance/`; update the model and regenerate with `evidence export`.

<!-- EVIDENCE:END -->
