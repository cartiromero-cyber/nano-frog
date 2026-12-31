/**
 * Runs the REAL /api/leads/assessment handler with the network simulated.
 * Proves behavior (not source text): no success unless the lead was saved.
 * No real database, email or website is contacted. Run: npm run test:leads
 */
const fs = require("fs"), path = require("path"), Module = require("module"), ts = require("typescript");
const root = path.resolve(__dirname, "..");

// Compile .ts on the fly and resolve the "@/..." alias.
require.extensions[".ts"] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, "utf8"), {
  compilerOptions: { module: "commonjs", target: "es2021", esModuleInterop: true }, fileName: f }).outputText, f);
const orig = Module._resolveFilename;
Module._resolveFilename = function (r, ...a) { return orig.call(this, r.startsWith("@/") ? path.join(root, r.slice(2)) : r, ...a); };

Object.assign(process.env, { VERCEL_ENV: "production", LEAD_STORE: "supabase", NEXT_PUBLIC_SUPABASE_URL: "https://fake.supabase.test",
  SUPABASE_SERVICE_ROLE_KEY: "fake", RESEND_API_KEY: "fake", LEAD_NOTIFY_EMAIL: "owner@example.test" });

let db = "up", mail = "up", saved = [], events = [];
const json = (o, s) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json" } });
global.fetch = async (u, init = {}) => {
  u = String(u.url || u); const method = init.method || "GET";
  if (u.includes("api.resend.com")) return mail === "up" ? json({ id: "x" }, 200) : json({ message: "down" }, 500);
  if (!u.startsWith("https://fake.supabase.test/")) throw new Error("Unexpected network call: " + u);
  if (u.includes("/lead_events")) { if (db === "down") throw new TypeError("fetch failed"); events.push(JSON.parse(init.body).event_type); return new Response(null, { status: 201 }); }
  if (db === "down") throw new TypeError("fetch failed");
  if (db === "no-columns" && method === "POST") return json({ code: "PGRST204", message: "Could not find the 'reference' column" }, 400);
  if (method === "POST") { saved.push(JSON.parse(init.body)); return new Response(null, { status: 201 }); }
  if (method === "PATCH") return new Response(null, { status: 204 });
  return json([], 200);
};
console.error = () => {}; const log = console.log; console.log = () => {};

const { NextRequest } = require("next/server");
const { POST } = require(path.join(root, "app/api/leads/assessment/route.ts"));
let ip = 0;
const good = { name: "ELYTRA SYSTEM TEST", phone: "4785550100", email: "test@example.test", address: "TEST - DO NOT CONTACT" };
const send = async (body, sameIp) => {
  saved = []; events = [];
  const r = await POST(new NextRequest("https://x.test/api/leads/assessment", { method: "POST", body: JSON.stringify(body),
    headers: { "content-type": "application/json", "x-forwarded-for": sameIp || `10.0.0.${++ip}` } }));
  return { status: r.status, body: await r.json() };
};
let bad = 0;
const check = (n, ok, d) => { if (!ok) bad++; log(`${ok ? "PASS" : "FAIL"}  ${n}${ok ? "" : "  " + JSON.stringify(d)}`); };

(async () => {
  let r = await send(good);
  check("healthy: success only with a saved row and a reference", r.status === 200 && r.body.ok && saved.length === 1 && /^ELY-/.test(r.body.reference), r);
  db = "down"; r = await send(good);
  check("database unreachable: visitor is told it failed", r.status === 500 && r.body.ok === false && saved.length === 0, r);
  db = "no-columns"; r = await send(good);
  check("migration missing: visitor is told it failed", r.status === 500 && r.body.ok === false && events.includes("PERSISTENCE_FAILED"), r);
  db = "up"; mail = "down"; r = await send(good);
  check("email down: lead still saved, failure recorded", r.body.ok && saved.length === 1 && events.includes("NOTIFICATION_FAILED"), { r, events });
  mail = "up"; r = await send({ name: "x" });
  check("missing fields: rejected, nothing saved", r.status === 400 && saved.length === 0, r);
  for (const phone of ["478-555-0100", "(478) 555-0100", "478 555 0100", "+1 478.555.0100"]) {
    r = await send({ ...good, phone });
    check(`phone typed as ${phone}: accepted`, r.body.ok && saved.length === 1, r);
  }
  r = await send({ ...good, _attribution: { utmSource: "google", gclid: "abc123", sourcePage: "/roof-repair" } });
  check("ad click and landing page are saved with the lead", saved[0]?.attribution?.gclid === "abc123" && saved[0]?.source_page === "/roof-repair" && saved[0]?.utm_source === "google", saved);
  r = await send({ ...good, phone: "555-0100" });
  check("phone without area code: rejected with a clear reason", r.status === 400 && /area code/.test(r.body.errors.phone), r);
  r = await send({ ...good, company: "bot" });
  check("spam trap: nothing saved", saved.length === 0 && events.includes("HONEYPOT_REJECTED"), r);
  for (let i = 0; i < 7; i++) r = await send(good, "10.9.9.9");
  check("seventh request in a minute: slowed down", r.status === 429, r);
  const store = process.env.LEAD_STORE; delete process.env.LEAD_STORE; r = await send(good);
  check("storage setting missing in production: visitor is told it failed", r.status === 500 && r.body.ok === false, r);
  process.env.LEAD_STORE = store;
  log(bad ? `\n${bad} FAILED` : "\nALL BEHAVIOR TESTS PASSED"); process.exit(bad ? 1 : 0);
})();
