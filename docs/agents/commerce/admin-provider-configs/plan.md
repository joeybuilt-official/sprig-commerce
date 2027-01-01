# Admin provider configuration — plan

**Area:** commerce · **Feature:** admin-provider-configs · **Status:** in progress
**Repo:** sprig-commerce · **Owner:** Builder (for Commerce)

## Question

Who needs this and which constraint does it serve?

Nava Bloom cannot take payment or send mail until Stripe and Resend credentials exist somewhere the
running app can read them. Today they exist only as container env (`SUPABASE_SERVICE_ROLE_KEY` was the
only secret), which means every key rotation is a compose edit and a rebuild by an operator. Dustin's
constraint, stated to Builder: **the admin UI must let him paste keys himself** — he will not file a
ticket to change a Stripe key.

Named requirement: an authenticated page in this app where the store owner pastes Stripe and Resend
credentials, they are stored server-side in `public.organization_provider_configs`, and the browser
can never read a stored secret back.

## Delete

What can be removed instead of built?

The tempting build is a second storage system — a `.env` writer, a secrets file mounted into the
container, or a separate vault service. All three are deleted here in favour of the table that already
exists (`organization_provider_configs`, migration `20270101000001`), because a table already gives us
audit columns, per-environment rows, and an update path with no redeploy.

## Deletion candidates

| Candidate | Removed? | Why | What we do instead |
|---|---|---|---|
| Per-key env vars for Stripe/Resend in `docker-compose.yml` | no | A compose edit per rotation is exactly what the owner asked to stop doing; the compose file also carries no rotation history. | One row per (org, provider, environment) in the existing table; env stays only for the Supabase service key. |
| A separate admin app or route namespace with its own auth | yes | One more deployable, one more login, for a single page. | `app/admin` inside this app, gated by a signed cookie. |
| A `secrets/` file mounted into the container | yes | Reintroduces the operator chore inside a different file. | Database row, written by the admin route. |
| Returning decrypted keys to the browser "for editing" | yes | Defeats the purpose — a key that reaches the client is exposed in devtools, logs and browser storage. | Fields render the stored value **masked** (`••••••••wxyz`); an empty or masked submit keeps the stored value. |
| EasyPost / SMTP admin fields | no (deferred) | They are valid provider types in the schema but nothing consumes them yet; building their forms now is unverified surface. | Stripe + Resend only. The schema already accepts the others. |
| A user table + password hashing for admin login | yes | One operator (Dustin); a second identity store is more surface than the page needs. | One `ADMIN_PASSWORD` env value compared in constant time; session is an HMAC-signed cookie with a 12-hour expiry. |

## Simplify

The least shape that satisfies the named requirement: one page, two route handlers, one pure masking
module, one server-side provider reader. No client-side SDK, no state library, no ORM.

## Accelerate

Not a performance change; the measurable is operator time. Before: rotate a key = edit compose, rebuild
image, restart, verify. After: paste, save, read `updated_at`. Verification is the saved row plus a
provider call made with the stored key (item 2, checkout), not a rebuild.

## Automate

Only what survived the above: the save path. No cron, no watcher — nothing else earned it.

## What gets built

| File | Purpose |
|---|---|
| `lib/mask.ts` | Pure masking/merge rules (masked submit never overwrites a stored secret). |
| `lib/providers.ts` | Server-only reader/writer for `organization_provider_configs`; `getProviderConfig(provider, env)` for checkout and mail. |
| `lib/admin-auth.ts` | Signed session cookie + constant-time password check + login throttle. |
| `app/api/admin/login/route.ts` | `POST` password → sets httpOnly cookie; `DELETE` clears it. |
| `app/api/admin/providers/route.ts` | `GET` masked configs, `POST` upsert (secrets never leave the server). |
| `app/admin/page.tsx` | Server component: login form or the config manager. |
| `components/admin/*` | Login form and provider config manager (client components). |

## Verification

- `npm test` — masking unit tests (secret masked, non-secret readable, masked submit keeps stored value).
- `npx tsc --noEmit` — types.
- `npm run build` — Next build.
- Live: save a Stripe test key through the page, confirm the row in Postgres, confirm `GET /api/admin/providers` returns only the mask, confirm an unauthenticated `GET` is 401.
