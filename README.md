# stale-constant-check

[![official-values](https://github.com/changedon/stale-constant-check/actions/workflows/official-values.yml/badge.svg)](https://github.com/changedon/stale-constant-check/actions/workflows/official-values.yml)

A minimum wage, a policy rate or a tax threshold copied into a constant goes stale and nothing fails. Here the build fails on the day the value in your code is no longer the one in force, and the error gives the new one.

[![Use this template](https://img.shields.io/badge/Use_this_template-1f883d)](https://github.com/changedon/stale-constant-check/generate)

## Set up

1. Click **Use this template**, then **Create a new repository**.
2. In `official-values.json`, write the values your code uses, by reference code.
3. Read the constants from that file in your code, so that there is one place to correct.

The check runs on each push, on each pull request and every day at 06:50 UTC. If the first run is red, one of the example values has changed since this template was written: the log gives the current one. GitHub pauses scheduled workflows after 60 days without activity in a public repository.

A call that fails (network, HTTP 429 or 5xx) warns and leaves the build green: it says nothing about the value.

To keep a new decree from turning an unrelated pull request red, remove `push` and `pull_request` from the workflow: the daily run alone then goes red.

In an existing project, copy `official-values.json`, `check.mjs` and the workflow.

## Find a reference code

```sh
npx -y changedon check_reference_value reference="minimum wage"
```

What a red run says:

```
Error: ECB deposit facility rate is 2.75 since 2026-12-23, before 2.5, the file says 2.5 (https://changedon.com/bce-taux-directeurs-dates/)
```

## Source

The data comes from [changedon.com](https://changedon.com), which keeps every version of public registers and dates each change. Its calls need no API key and are limited to 1,000 per hour per IP address. Client, API description and other recipes: [changedon/changedon](https://github.com/changedon/changedon).

MIT licence.
