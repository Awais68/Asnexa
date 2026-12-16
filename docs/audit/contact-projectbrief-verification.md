# Contact and ProjectBrief verification

Date: 2026-12-16

## Summary

- Ports 3000 and 49152 had no listeners at the initial check. No old Next dev/build process was found or stopped. The mock dev server started for this check was stopped afterward; the final port check was clear.
- ProjectBrief passed the requested browser journey in headless Chrome. Contact success used `CONTACT_EMAIL_PROVIDER=mock`; the failure and booking destination were intercepted locally. No production email, D1, or production secret was used.
- All five requested states passed. Screenshots are in [`screenshots/`](screenshots/).
- A sandboxed Turbopack build timed out after 600 seconds at `compile`. A sandboxed Webpack run failed because its TypeScript subprocess could not return `--showConfig` output. The TypeScript child-process probe returned `EPERM` inside the sandbox.
- Repeating both builds with host process permissions succeeded. Webpack and Turbopack therefore both build successfully; no application fix is indicated.

## ProjectBrief browser journey

Started Next.js 16.4.6 on port 49152 with `CONTACT_EMAIL_PROVIDER=mock`. No D1 binding, email provider, or production secret was configured for these runs. Chrome DevTools Protocol intercepted `/api/contact` responses and fulfilled the fake booking destination locally.

| Case | Result | Screenshot |
| --- | --- | --- |
| Empty form submit shows validation | Pass | [projectbrief-a-empty-validation.png](screenshots/projectbrief-a-empty-validation.png) |
| Name and email submit shows success | Pass | [projectbrief-b-success.png](screenshots/projectbrief-b-success.png) |
| Mock API failure shows retryable error | Pass | [projectbrief-c-retryable-error.png](screenshots/projectbrief-c-retryable-error.png) |
| Retry uses the same idempotency key and succeeds | Pass | [projectbrief-c-retry-success.png](screenshots/projectbrief-c-retry-success.png) |
| Booking URL configured: link shown and click reaches the exact configured URL | Pass | [projectbrief-d-booking-present.png](screenshots/projectbrief-d-booking-present.png) |
| Booking URL unset: link hidden; page remains usable | Pass | [projectbrief-e-booking-absent.png](screenshots/projectbrief-e-booking-absent.png) |

The two intercepted contact requests in the failure/retry case carried the same key. The destination used was `http://booking.example.test/`, served from the local browser interceptor; no external booking service was contacted.

## Production build diagnosis

The installed Next CLI documentation (`node_modules/next/dist/docs/01-app/03-api-reference/06-cli/next.md`) confirms `next build --debug` and `next build --webpack` are supported in Next 16.4.6.

### Sandboxed attempts

1. `timeout 600s npm run build -- --debug` exited `124` at the timeout. Last output was `Creating an optimized production build ...` followed by a warning that Turbopack deleted its cache after detecting an internal error. `.next/diagnostics/build-diagnostics.json` reported `buildStage: compile` and `useBuildWorker: true`.
2. At an elapsed sample of 5:09, the Next process was state `S` (sleeping), `wchan=ep_poll`, about 1,019,472 KiB RSS (~1.0 GiB), 12.38 GiB virtual size, and 7.8% accumulated CPU. At that sample, system memory was 22 GiB total, 8.6 GiB available, and 3.1 GiB swap used. A 10-second syscall trace showed worker threads waiting in `epoll_wait`; no build output files advanced. The timeout later terminated the process.
3. `timeout 600s npm run build -- --webpack --debug` exited `1` at compile with `Could not parse output from TypeScript's --showConfig.` Running Next's exact TypeScript CLI helper inside the sandbox showed the child command returned no stdout; a direct child-process probe reported `EPERM`. Running the same `tsc --showConfig --project tsconfig.json --pretty false` directly produced valid JSON.

### Host-permission runs

- `timeout 600s npm run build -- --webpack --debug`: **Pass**, exit 0. Webpack compiled in 19.8s; TypeScript finished in 14.1s; static generation and route output completed. The debug log includes retries for some build-time requests, but the build succeeded.
- `timeout 600s npm run build -- --debug`: **Pass**, exit 0. Turbopack compiled in 12.7s; TypeScript finished in 3.0s; static generation and route output completed. The earlier cache warning did not prevent the build.

Logs: [sandbox Turbopack](build-debug-turbopack.log), [sandbox Webpack](build-debug-webpack.log), [host Webpack](build-debug-webpack-escalated.log), [host Turbopack](build-debug-turbopack-escalated.log).

### Conclusion

The apparent build hang and the sandbox-only TypeScript parse error came from process restrictions in the sandbox. Both bundlers complete when Next can start its child processes. No application bug was confirmed, so no application code or visual baseline was changed. A code fix is not indicated; the build must run in an environment that permits Next's build workers and TypeScript child process.

## Earlier contact-flow audit

The prior local audit remains unchanged: the D1 migration and seven mocked route scenarios were recorded as passing on 2026-12-15. Those mocks exercised route logic and an in-memory storage helper, not production D1 or delivery. This browser run adds direct verification of ProjectBrief's visible success and retry states without claiming production delivery.
