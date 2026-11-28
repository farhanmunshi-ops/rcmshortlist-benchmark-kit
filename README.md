# RCMShortlist Benchmark Kit (Zero-PHI)

Zero-dependency, strict Zero-PHI CLI and open 2026 outpatient benchmark dataset maintained by [RCMShortlist](https://rcmshortlist.com) covering Specialty x EHR medical billing fee bands, denial risks, in-house vs. outsourced RCM cost math, and 90+ day A/R aging health across **ABA Therapy, Dermatology, Behavioral Health & Psychiatry, Orthopedics, Physical Therapy, and Cardiology / ASC**.

> **Zero-PHI Policy:** Never pass patient names, dates of birth, SSNs, member IDs, or medical record numbers into this CLI or API. Only aggregate practice metrics are accepted.

## Quick CLI Usage

```bash
# Benchmark Specialty x EHR fee range, CPT/modifier denial risks, and vetting checklist
node bin/rcmshortlist-bench.mjs match --specialty aba-therapy --ehr centralreach --collections 200000 --providers 6

# Print bundled CC BY 4.0 2026 Specialty RCM JSON benchmark dataset
node bin/rcmshortlist-bench.mjs dataset
```

## Public Zero-PHI Remote MCP Server (Read-Only, Streamable HTTP)

Connect any MCP-compatible AI client directly to `https://rcmshortlist.com/mcp` (discovery manifest at `https://rcmshortlist.com/.well-known/mcp.json`, OpenAPI 3.1 at `https://rcmshortlist.com/openapi.json`):

- `match_specialty_rcm_profile`: Returns modeled 2026 fee range, monthly minimums, CPT/modifier risks, and EHR vetting questions.
- `calculate_inhouse_vs_outsourced_rcm`: Compares fully loaded in-house billing payroll vs. specialty outsourced percentage fees and denial rework.
- `analyze_ar_aging_health`: Audits 0-30 through 120+ day A/R aging buckets against outpatient health thresholds and estimates recoverable cash.
- `audit_rcm_contract_terms`: Flags post-termination A/R wind-down fees, proprietary billing lock-in, auto-renewals, and HIPAA BAA subcontractor gaps.

## Interactive Web Tools
- [Specialty x EHR Medical Billing Matcher](https://rcmshortlist.com/tools/rcm-matcher/)
- [In-House vs. Outsourced RCM Cost Calculator](https://rcmshortlist.com/tools/billing-cost-calculator/)
- [90+ Day A/R & Denial Leakage Auditor](https://rcmshortlist.com/tools/ar-denial-leakage-auditor/)
- [2026 Specialty RCM Benchmark Report & PDF](https://rcmshortlist.com/research/)

## License
Code: MIT. Benchmark dataset (`data/2026-specialty-rcm-benchmarks.json`): CC BY 4.0.

## Live AI Agent & Protocol Endpoints

Zero-authentication, read-only endpoints live on `https://rcmshortlist.com` for RCMShortlist zero-PHI specialty medical billing & ERA 835 CARC/RARC decoder:

| Protocol | Endpoint | Notes |
|---|---|---|
| **Remote MCP** (Streamable HTTP) | `https://rcmshortlist.com/mcp` | JSON-RPC `initialize`, `tools/list`, `tools/call` (`/.well-known/mcp.json`) |
| **Microsoft NLWeb v0.5** | `https://rcmshortlist.com/ask?query=...` | Natural-language retrieval returning Schema.org JSON |
| **Google A2A Agent Card** | `https://rcmshortlist.com/.well-known/agent-card.json` | Machine-readable agent capabilities & skills |
| **Edge Markdown** | `Accept: text/markdown` or `?format=md` | Clean token-counted markdown with `x-markdown-tokens` header |
