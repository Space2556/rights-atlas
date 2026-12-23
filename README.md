# Rights Atlas

Public statutory consumer and passenger rights registry published as an Open Agentic Website (`rights_atlas`).

Works standalone in any browser with zero dependencies, and publishes three read only public tools through its cross origin action bridge (`callerOrigins: ["*"]`) so any other Open Agentic Website can call it after visitor consent.

## Published Network & Actions
1. **Network name:** `rights_atlas` (front agent: `rights_atlas_guide`)
2. **`list_rights_topics` (`read`, bridge shared):** Lists available jurisdictions, categories, citations, and deadlines.
3. **`lookup_consumer_rights` (`read`, bridge shared):** Filters EU, UK, US, and multi country statutory consumer rights with remedies and official source URLs.
4. **`calculate_flight_compensation` (`read`, bridge shared):** Deterministic EU261 (EUR) and UK261 (GBP) compensation calculator with cash vs voucher guidance.

## Run Locally
From the repository parent folder containing `agentic-web` (or using its `serve_site.mjs` script):
```bash
node path/to/agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 8081
```
To test with your own LLM API key, open AI model settings, paste a key, test a query, then click Delete setup and close the tab when finished. Messages and page data read by the assistant go to the LLM provider you choose.

## Files
1. `index.html`, `styles.css`, `data.js`, `script.js`: Standalone registry UI, EU261/UK261 calculator, and pure statutory dataset.
2. `rights_atlas.hocon` and generated `rights_atlas.network.json`: Declarative Neuro SAN network definition.
3. `agent-manifest.json`, `links.json`, `agent-mcp.json`, `.well-known/`: Open Agentic Web manifest and discovery files.
4. `site-actions.js`, `site.js`, `bridge/`: Local and cross origin read action bridge.
5. `runtime/`: Unchanged Open Agentic Web browser runtime.
6. `tests/`: Node integration tests verifying manifest, network, actions, and calculator logic.

## Disclaimer
Rights Atlas provides general public statutory information only, not legal representation or legal advice.
