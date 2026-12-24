# Checkout service · DevGuard Harness plugin demo

[![Checkout CI](https://github.com/nithin999989/checkout-harness-demo/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/nithin999989/checkout-harness-demo/actions/workflows/ci.yml)

This Node.js checkout service calculates totals in cents and generates an order ID. The team uses the built-in `crypto.randomUUID()` instead of adding the `uuid` dependency. [DevGuard policy](devguard.yaml) makes that decision repeatable in CI.

## See the gate in action

| Branch | Source change | Expected CI |
|---|---|---|
| [main](https://github.com/nithin999989/checkout-harness-demo/actions?query=branch%3Amain) | `import { randomUUID } from 'crypto'` | Policy passes, then four tests run |
| [violation](https://github.com/nithin999989/checkout-harness-demo/actions?query=branch%3Aviolation) | `import { v4 as randomUUID } from 'uuid'` | Policy fails on line 1 and tests are skipped |

[Compare the one-line change](https://github.com/nithin999989/checkout-harness-demo/compare/main...violation). The violation branch is an intentional negative example. The gate reads source before resolving imports, so the prohibited dependency is never installed. To fix the violation, restore the entire import statement from main.

## How it runs

The [GitHub Actions workflow](.github/workflows/ci.yml) mounts this checkout in the published [DevGuard Harness image](https://github.com/nithin999989/devguard-harness/releases/tag/v0.1.0). Python, the scanner and reporting logic are inside the image. The application repository supplies its policy and source. The container exit code controls the next job. The workflow annotates the offending line and saves JUnit, SARIF and a text summary under **Artifacts**.

## Use Harness

- **Harness Platform CI** — Import [pipeline.yaml](.harness/pipeline.yaml), supply your organization and project, connect this Git repository, choose a branch and set the GHCR connector. The Plugin step collects JUnit results.
- **Harness Open Source / Gitness** — Import [gitness.yaml](.harness/gitness.yaml) as a pipeline in a clone of this repo. Its Run step invokes the image in the checked-out workspace.

Both Harness examples run the policy check. GitHub Actions runs the additional Node.js test job. Configure triggers and required checks separately for your environment.

## Reproduce locally

From this checkout, run the following with Docker Desktop and Node.js 22 in Bash or PowerShell.

```sh
docker run --rm -v "${PWD}:/workspace" -e PLUGIN_PATH=src -e PLUGIN_FORMAT=console ghcr.io/nithin999989/devguard-harness:0.1.0
node --test
```

Switch to `violation` and repeat just the Docker command. Expect exit code 1 and `Replace uuid with crypto`. Switch back to `main` for the working example.
