import fs from "node:fs"
import http from "node:http"
import os from "node:os"
import path from "node:path"
import type { AddressInfo } from "node:net"
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest"
import { Llm } from "../electron/services/llm"
import { APP_TOKEN } from "../shared/relay"
import { PlanService } from "../electron/services/plan"
import { SettingsStore } from "../electron/services/settings"

const dirs: string[] = []
function store(): SettingsStore {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "hintily-managed-api-"))
  dirs.push(dir)
  return new SettingsStore(path.join(dir, "settings.json"), { version: "1.2.0", platform: "win32" })
}
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true })
})

/** A tiny OpenAI-compatible server: /models, and /chat/completions (plain and streamed). */
interface Seen {
  path: string
  auth: string | undefined
  headers: http.IncomingHttpHeaders
  body: Record<string, unknown>
}
const seen: Seen[] = []
let reply = { status: 200, text: "OK" }
let server: http.Server
let base = ""
beforeAll(async () => {
  server = http.createServer((req, res) => {
    let raw = ""
    req.on("data", (c) => (raw += c))
    req.on("end", () => {
      const body = raw ? (JSON.parse(raw) as Record<string, unknown>) : {}
      seen.push({ path: req.url ?? "", auth: req.headers.authorization, headers: req.headers, body })
      if (reply.status !== 200) {
        res.writeHead(reply.status, { "Content-Type": "application/json" })
        return res.end(JSON.stringify({ error: { message: "nope" } }))
      }
      if (req.url === "/v1/models") {
        res.writeHead(200, { "Content-Type": "application/json" })
        return res.end(JSON.stringify({ data: [{ id: "zeta" }, { id: "alpha" }] }))
      }
      if (body.stream) {
        res.writeHead(200, { "Content-Type": "text/event-stream" })
        for (const part of ["Hel", "lo"]) {
          res.write(`data: ${JSON.stringify({ id: "1", object: "chat.completion.chunk", created: 0, model: body.model, choices: [{ index: 0, delta: { content: part }, finish_reason: null }] })}\n\n`)
        }
        res.write(`data: ${JSON.stringify({ id: "1", object: "chat.completion.chunk", created: 0, model: body.model, choices: [], usage: { prompt_tokens: 3, completion_tokens: 2, total_tokens: 5 } })}\n\n`)
        return res.end("data: [DONE]\n\n")
      }
      res.writeHead(200, { "Content-Type": "application/json" })
      res.end(JSON.stringify({ id: "1", object: "chat.completion", created: 0, model: body.model, choices: [{ index: 0, message: { role: "assistant", content: reply.text }, finish_reason: "stop" }], usage: { prompt_tokens: 3, completion_tokens: 1, total_tokens: 4 } }))
    })
  })
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve))
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/v1`
})
afterAll(() => server.close())
afterEach(() => {
  seen.length = 0
  reply = { status: 200, text: "OK" }
})

describe("managed AI client", () => {
  it("routes every request through the relay with the desktop token and device headers", async () => {
    const settings = store()
    const llm = new Llm(settings, base.replace(/\/v1$/, ""))
    const res = await llm.chat([{ role: "user", content: "hi" }], undefined, "answer")
    expect(res).toEqual({ text: "OK", tokens: 4 })
    expect(seen[0].auth).toBe(`Bearer ${APP_TOKEN}`)
    expect(seen[0].body.model).toBe("relay")
    expect(seen[0].headers["x-meetingly-task"]).toBe("answer")
    expect(seen[0].headers["x-device-id"]).toBe(settings.deviceId())
  })

  it("streams text and sends screenshots to the same managed endpoint", async () => {
    const llm = new Llm(store(), base.replace(/\/v1$/, ""))
    const chunks: string[] = []
    const res = await llm.chat([{ role: "user", content: "hi" }], (delta) => chunks.push(delta), "auto")
    expect(chunks.join("")).toBe("Hello")
    expect(res.tokens).toBe(5)
    expect(seen[0].headers["x-meetingly-task"]).toBe("auto")
    expect(seen[0].auth).toBe(`Bearer ${APP_TOKEN}`)
    await llm.vision("fixture-image", "Describe the screen")
    expect(seen[1].headers["x-meetingly-task"]).toBe("vision")
    expect(JSON.stringify(seen[1].body.messages)).toContain("data:image/jpeg;base64,fixture-image")
  })

  it("discards a legacy customer key on load instead of routing to its endpoint", async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "hintily-legacy-profile-"))
    dirs.push(dir)
    const file = path.join(dir, "settings.json")
    fs.writeFileSync(file, JSON.stringify({ deviceId: "legacy-device", ownKey: { baseUrl: "http://127.0.0.1:1/v1", model: "legacy", key: "legacy-fixture" } }))
    const settings = new SettingsStore(file)
    expect(settings.get()).not.toHaveProperty("ownKey")
    expect(settings.view()).not.toHaveProperty("ownKey")
    expect(JSON.parse(fs.readFileSync(file, "utf8"))).not.toHaveProperty("ownKey")
    await new Llm(settings, base.replace(/\/v1$/, "")).chat([{role: "user", content: "hi"}])
    expect(seen[0].auth).toBe(`Bearer ${APP_TOKEN}`)
  })

  it("always obtains the plan from the relay", async () => {
    const plan = new PlanService({ settings: store(), fetch: (async () => new Response(JSON.stringify({ plan: "pro", used: {}, limits: {} }))) as never })
    expect((await plan.refresh()).status).toBe("ok")
  })
})
