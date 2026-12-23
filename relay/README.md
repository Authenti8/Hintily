# Hintily relay

The small Node service for AI requests, transcription and plan usage. It retains the upstream account protocol
while Hintily's own business layer is developed. It holds the AI provider key and the Deepgram key,
picks the model for each task and counts usage per account, so the desktop app ships with no provider keys and
users configure nothing.

The desktop sends AI requests to this relay. The operator configures OpenAI credentials in the relay environment, and customers rely on their account plan for access.

```
GET  /health                     -> { ok, version, models, plans, guestUntil }
GET  /v1/usage                   today's usage and limits for the calling account
POST /v1/chat/completions        OpenAI-compatible; Authorization: Bearer <APP_TOKEN>, X-Device-Id: <id>
GET  /v1/listen (WebSocket)      Deepgram live passthrough; same auth via headers or ?token=&device=
```

The upstream public instance is `https://aiprimetech.io/igpt` (nginx strips the `/igpt/` prefix).

**Accounts and plans.** Every request from app 1.1.0 on carries the user's account token (`X-Meetingly-Account`);
the relay asks the account service (`GET /api/meetingly/entitlement`, cached 5 min) for the user and plan, and
counts per account per UTC day. Budgets are in `plans.mjs`; everything is fair use:

| | Guest (1.0.0, per IP, until 2026-11-04) | Free | Pro | Unlimited |
|---|---|---|---|---|
| answers (`answer`, real answers of `auto`) | 20 | 50 | 300 | 2,000 |
| screen analysis (`vision`) | 3 | 3 | 50 | 300 |
| listening (`suggest`, `auto` checks that answer nothing; ~20 s each) | 60 | 90 | 720 | 1,440 |
| meeting reports (`report`) | 1 | 1 | 20 | 100 |
| tokens (ceiling over everything) | 60k | 100k | 3M | 4M |
| requests per minute | 15 | 15 | 30 | 60 |
| requests at once | 1 | 2 | 3 | 4 |
| cloud transcription (Deepgram) minutes | 30 | — | — | 480 |

Plus 600 free answers per IP per day across free accounts, `CHAT_PER_DAY` requests per account, `RPM_PER_IP` per IP.
Limits answer 429 with `{error: {code, message, resetAt}}` and `x-should-retry: false`. Plans without cloud
transcription get 403 on `/v1/listen`; the app transcribes on the computer instead.

**Models are chosen here, never by the app.** The app sends `X-Meetingly-Task: answer | suggest | vision | report`;
`DEFAULT_MODEL` serves everything, `MODEL_<PLAN>` a plan, `MODEL_<TASK>` a task, `MODEL_<PLAN>_<TASK>` one task on one
plan; `FALLBACK_MODEL[_<PLAN>]` is tried when the first choice fails before sending anything. `claude-*` models go to
`CLAUDE_BASE_URL` when it is set. Responses carry `X-Meetingly-Model` with the model that served them. Switching
models needs a restart, not an app release.

## Running it

```bash
cd relay
npm ci
cp relay.env.example .env    # set OPENAI_API_KEY and HINTILY_LOCAL_DEV=1
npm start                    # http://127.0.0.1:8090/health
npm test
```

The desktop defaults to `http://127.0.0.1:8090`; use `HINTILY_RELAY_URL` to change it. The app token must match
`app/shared/relay.ts`. Local development requires `HINTILY_LOCAL_DEV=1`, loopback binding and disabled proxy trust. Production access requires an account. Deepgram is optional when using on-device speech recognition. In production it runs as a systemd service (`hintily-relay.service`) behind nginx
(`nginx-location.conf`, `nginx-upgrade-map.conf`); `deploy.sh <ssh-host>` copies and restarts it.

Install `nginx-safe-log.conf` in the nginx HTTP context before loading the server configuration, for example
as `/etc/nginx/conf.d/00-hintily-safe-log.conf`. The location file uses its `hintily_relay_safe` format,
which omits query strings and referrers because WebSocket connection URLs can contain account credentials.
Run `nginx -t` before reloading. Keep any older access logs restricted to privileged operators.
