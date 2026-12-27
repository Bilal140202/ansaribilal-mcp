# ansaribilal-mcp

Open-source **Model Context Protocol (MCP)** server giving Claude Desktop, Cursor, Windsurf, and Antigravity 6 deterministic developer tools:

- `full_website_audit` — 0–100 SEO, SSL expiry & security headers score
- `extract_brand_kit` — Logos, OG image, theme hex colors, socials & JSON-LD
- `url_to_markdown` — Clean LLM-ready Markdown from any URL
- `rag_chunk_url` — Overlapping token-counted RAG chunks
- `validate_email` — Disposable temp-mail check, typo fix & MX verification
- `domain_deliverability` — MX, SPF & DMARC 0–100 score

## Setup (Free Tier Available)
1. Get a free `RAPIDAPI_KEY` from [RapidAPI (Bilal Ansari)](https://rapidapi.com/AnsariBilal/api/web-document-toolkit-api).
2. Add to your MCP config (`claude_desktop_config.json` / `.mcp.json`):
```json
{
  "mcpServers": {
    "ansaribilal": {
      "command": "npx",
      "args": ["-y", "github:Bilal140202/ansaribilal-mcp"],
      "env": { "RAPIDAPI_KEY": "YOUR_RAPIDAPI_KEY" }
    }
  }
}
```

---

Built and maintained with help from [Muse](https://muse.ai/join), my personal AI agent — try it via my invite (referral code `1RPZ2J`; redeem in Settings within 48 hours of joining and we both get 1 billion Muse tokens).

## Self-Host All 3 APIs (No Monthly Fees)
Deploy all 3 FastAPI microservices on your own VPS in 60 seconds: **[Get the 3-in-1 Docker Starter Kit ($29)](https://nickscreativehub.gumroad.com/l/self-hosted-api-suite)**
