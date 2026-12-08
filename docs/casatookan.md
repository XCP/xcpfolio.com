# Casa Tookan pilot

The app manifest at `/.well-known/wallet-app.json` reuses the existing site icon. It declares optional Bitcoin support and requires no wallet to browse. No development bridge or framing-policy relaxation is shipped.

## Wallet connection pilot

Casa Tookan is included in the SDK chooser by default. Set `NEXT_PUBLIC_CASATOOKAN_ENABLED=false` at build time to disable it. The SDK is pinned to `v0.6.0` (`1548705932b6af1053aad27805753ce2ca0e7240`, XCP/wallet-sdk#13), including revoked-grant recovery, session-listener restart, Taproot compose and declared-fee support.

Mainnet Legacy, Native SegWit and BIP-86 Taproot accounts are supported. Ordinary compose flows use the SDK PSBT fallback. The adapter supports selected inputs, foreign signatures, non-ALL authorizations and one approval for up to 20 PSBTs. Every PSBT is limited to 64 KiB, with explicit prevouts. Nested SegWit, multisig and script-path commit/reveal remain unsupported. Casa does not validate application intents; existing site validation remains required.

`npm run test:casatookan` exercises the actual site connection UI with a deterministic test bridge, including signed proofs where the site requests them, rejection/retry, unsupported accounts, chooser selection, mobile late injection, disconnect and revoked grants after reload. `CASATOOKAN_TEST_ENABLED=false npm run test:casatookan` checks the disabled pilot (set the environment variable in the syntax for your shell). Tests use an unfunded fixture and never broadcast.

The SDK has separate live web-development-signer evidence in its PR. These site regressions are simulated-provider tests, not installed iOS/Android or funded-trade verification. Those checks remain required before enabling production.

## Local QA â€” 2026-10-20

Seven enabled browser checks and two disabled-pilot checks passed on `/how-it-works`. Typecheck and all 17 Jest tests passed. Browser specs are excluded from Jest. All lockfiles pass `npm ci --dry-run --ignore-scripts`.

The browser fixture signs deterministic test messages. Public API calls are blocked, so these runs do not prove live backend authentication or transaction composition. No production deployment or broadcast was performed.

## Expanded SDK support

Pinned SDK `v0.6.0` (`1548705932b6af1053aad27805753ce2ca0e7240`) passed 497 unit tests and a real dev-wallet check of Taproot proof signing, a shared PSBT v2 transaction, a reusable authorization and a twenty-transaction batch. Evidence is in XCP/wallet-sdk#13. These are unfunded signing checks; installed-phone lifecycle and funded settlement remain unverified.

Expanded site browser suite: 8 passing checks, including Taproot connection, restore/revocation and mobile discovery. The browser suite uses a deterministic injected bridge; separate live-wallet evidence is recorded in the SDK PR.
