# Integration Studio

A concept prototype for a CloudEagle Product Manager assignment. It lets an IT admin build, test and approve a read-only SaaS connector from API documentation, without writing code.

> Concept work. Not an official CloudEagle product. All people and data are fictional.

**Live demo:** https://jade-marshmallow-d86d39.netlify.app/

![Clarification screen](figma/png/f03.png)

## Try it in two minutes

Calendly → Analyze documentation → Count meetings per person → Generate code & test → Missing permissions → Run test → Retry as an admin → Continue to approval → Approve.

The key moment: asked "who hasn't used Calendly in 30 days?", the builder finds that the API has no login data. It stops and asks the admin how to measure activity instead of inventing a metric.

## What's real and what isn't

| Implemented | Simulated | Proposed |
|---|---|---|
| Docs by URL, paste or upload (≤ 4 MB) | All data: five fictional employees | Hosted LLM planner with an evaluation set |
| Parsing of GET operations, auth and paging | Authentication in the sandbox | Isolated runtime, secrets vault, scoped OAuth |
| Missing-data question that blocks code generation | AI planner: local classifier, or the browser's on-device model when available | Live preview, then production with an audit trail |
| Node.js connector to inspect and download | Approval: session only, nothing deployed | Write actions behind a separate approval |
| Sandbox run, 403 failure and retry, approval gate | | |

**AI design:** the model proposes and deterministic code decides. The planner picks documented operation IDs and returns JSON. A validator checks that the IDs exist and are GET-only, fixed templates write the code, and a person approves exactly what runs.

## Run locally

No install, account or API key needed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:8000/.

Tests (Node 20+, no npm install):

```sh
node smoke.cjs                                  # YAML, GET selection, missing login, 7/30/60 days, 403, paging
cd figma && node mock-test.js plugin/code.js && node lint.js
```

## Project map

- `dist/`: the static site (no build step)
  - `index.html`: interface and styles
  - `app.js`: UI, import, code generation, sandbox tests, simulated approval
  - `engine.js`: documentation parser, scoring, request runtime
  - `planner.js`: classifier, optional on-device model adapter, evidence checks, "How this plan was made"
  - `cal-report.js`: Calendly read-only connector and fictional transport
  - `yaml.js`: vendored js-yaml ([license](dist/yaml-license.txt))
- `figma/`: a Figma plugin that builds the editable design (cover, 8 screens, notes, components), plus PNG previews. See [figma/README.md](figma/README.md).
- `examples/warehouse.yaml`: synthetic custom API for testing uploads
- `DEPLOY.md`: hosting steps for Netlify, GitHub Pages or Vercel

## Safety notes

The prototype makes no real calls to providers and stores no credentials. Downloaded connectors are separate Node.js scripts: read the source before running one, and never commit real tokens.
