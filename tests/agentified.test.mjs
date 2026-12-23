import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { ActionRegistry } from "../runtime/actions.js";
import { AgentNetwork, validateNetwork } from "../runtime/kernel.js";
import { buildToolTable, runAgent } from "../runtime/runner.js";
import { TraceBus } from "../runtime/trace.js";
import { StubDocument } from "./stub_document.mjs";
import { StubOption } from "./stub_option.mjs";
import { ScriptedModel } from "./scripted_model.mjs";

const NETWORK_NAME = "rights_atlas";
const BASE = "http://localhost:8081";

globalThis.document = StubDocument.fromHtml(
  await readFile(new URL("../index.html", import.meta.url), "utf8"),
  `${BASE}/`
);
globalThis.Option = StubOption;

const { registerActions } = await import("../site-actions.js");
const { registerActions: registerBridgeActions } = await import("../bridge/bridge-actions.js");

async function load() {
  const config = JSON.parse(await readFile(new URL(`../${NETWORK_NAME}.network.json`, import.meta.url), "utf8"));
  const manifest = JSON.parse(await readFile(new URL("../agent-manifest.json", import.meta.url), "utf8"));
  return { config, manifest, network: new AgentNetwork(config, NETWORK_NAME) };
}

async function createRegistry(registerFn) {
  const registry = new ActionRegistry();
  await registerFn({ register: registry.register.bind(registry, { base: BASE, network: NETWORK_NAME }) });
  return registry;
}

test("network passes validator and matches manifest", async () => {
  const { manifest, network } = await load();
  const issues = validateNetwork(network);
  assert.deepEqual(issues.errors, []);
  assert.deepEqual(issues.warnings, []);
  assert.equal(manifest.networks[0].name, NETWORK_NAME);
  assert.equal(network.findFrontMan(), manifest.networks[0].front_man);
});

test("bridge shares all 3 read actions publicly with callerOrigins *", async () => {
  const bridgeReg = await createRegistry(registerBridgeActions);
  const entries = Array.from(bridgeReg.entries.values());
  assert.equal(entries.length, 3);
  for (const entry of entries) {
    assert.equal(entry.effect, "read");
    assert.equal(entry.availability, "bridge");
    assert.deepEqual(entry.callerOrigins, ["*"]);
  }
});

test("calculate_flight_compensation returns deterministic EU261 and UK261 amounts", async () => {
  const reg = await createRegistry(registerActions);
  const catalog = reg.catalog({ base: BASE, network: NETWORK_NAME });
  const calcEntry = catalog.find((e) => e.name === "calculate_flight_compensation");
  assert.ok(calcEntry);

  const uk = await reg.execute(
    reg.prepare({ kind: "action", action: calcEntry.ref, arguments: { jurisdiction: "UK", distance_km: 344, delay_hours: 4, notice_days: 0 } }),
    Boolean,
    "test-uk"
  );
  assert.equal(uk[0].result.ok, true);
  assert.equal(uk[0].result.currency, "GBP");
  assert.equal(uk[0].result.compensation_amount, 220);

  const eu = await reg.execute(
    reg.prepare({ kind: "action", action: calcEntry.ref, arguments: { jurisdiction: "EU", distance_km: 4200, delay_hours: 5 } }),
    Boolean,
    "test-eu"
  );
  assert.equal(eu[0].result.currency, "EUR");
  assert.equal(eu[0].result.compensation_amount, 600);

  const bad = await reg.execute(
    reg.prepare({ kind: "action", action: calcEntry.ref, arguments: { jurisdiction: "EU", distance_km: 500, delay_hours: 1, notice_days: 30 } }),
    Boolean,
    "test-ineligible"
  );
  assert.equal(bad[0].result.eligible, false);
  assert.equal(bad[0].result.compensation_amount, 0);
});

test("front agent invokes website_calculate_flight_compensation with scripted model", async () => {
  const loaded = await load();
  const reg = await createRegistry(registerActions);
  const model = new ScriptedModel([
    {
      tool: "website_calculate_flight_compensation",
      arguments: { jurisdiction: "UK", distance_km: 344, delay_hours: 4, notice_days: 0 },
    },
    { text: "Under UK261 you may be owed GBP 220." },
  ]);

  const ctx = {
    network: loaded.network,
    manifest: loaded.manifest,
    actions: reg,
    baseOrigin: BASE,
    displayOrigin: new URL(BASE).host,
    trace: new TraceBus(),
    isTop: true,
    frontMan: loaded.network.findFrontMan(),
    history: [],
    llm: model,
  };
  const spec = loaded.network.getAgentSpec(loaded.network.findFrontMan());
  const table = await buildToolTable(ctx, spec, [], null);
  assert.ok(table.toolByName.has("website_calculate_flight_compensation"));

  const out = await runAgent(ctx, loaded.network.findFrontMan(), "Calculate UK261 for 344 km cancelled today");
  const text = typeof out === "string" ? out : (out.text ?? out.answer ?? JSON.stringify(out));
  assert.ok(text.includes("GBP 220"), text);
  assert.equal(model.toolResults(1)[0].result.compensation_amount, 220);
});
