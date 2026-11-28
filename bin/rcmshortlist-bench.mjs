#!/usr/bin/env node
/**
 * Zero-PHI CLI calling RCMShortlist's public Specialty x EHR benchmark API or printing the bundled 2026 JSON dataset.
 * Never pass patient names, dates of birth, SSNs, or medical record numbers.
 * Usage:
 *   node bin/rcmshortlist-bench.mjs match --specialty aba-therapy --ehr centralreach --collections 180000 --providers 6
 *   node bin/rcmshortlist-bench.mjs dataset
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dir = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const cmd = args[0] || 'help';

function flag(name, fallback) {
  const i = args.indexOf(`--${name}`);
  return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
}

if (cmd === 'dataset') {
  console.log(readFileSync(join(__dir, '..', 'data', '2026-specialty-rcm-benchmarks.json'), 'utf8'));
  process.exit(0);
}

if (cmd === 'match') {
  const qs = new URLSearchParams({
    specialty: flag('specialty', 'aba-therapy'),
    ehr: flag('ehr', 'centralreach'),
    monthlyCollections: flag('collections', '150000'),
    providers: flag('providers', '5'),
  });
  const res = await fetch(`https://rcmshortlist.com/api/match?${qs}`);
  console.log(JSON.stringify(await res.json(), null, 2));
  process.exit(0);
}

console.log(`RCMShortlist Zero-PHI Benchmark CLI (https://rcmshortlist.com)
Commands:
  match   --specialty aba-therapy|dermatology|behavioral-health|orthopedics|physical-therapy|cardiology --ehr centralreach|modmed|athenahealth --collections 150000 --providers 5
  dataset Print bundled 2026 Specialty RCM benchmark JSON (CC BY 4.0)

Public Zero-PHI Streamable HTTP MCP Endpoint: https://rcmshortlist.com/mcp
OpenAPI 3.1 Spec: https://rcmshortlist.com/openapi.json`);
