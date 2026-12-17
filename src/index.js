#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY || "";

async function callRapidApi(host, path, body) {
  if (!RAPIDAPI_KEY) {
    throw new Error("Set RAPIDAPI_KEY env var. Get a free key at https://rapidapi.com/AnsariBilal/api/web-document-toolkit-api");
  }
  const res = await fetch(`https://${host}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-rapidapi-host": host,
      "x-rapidapi-key": RAPIDAPI_KEY,
    },
    body: JSON.stringify(body),
  });
  return res.json();
}

const server = new McpServer({ name: "ansaribilal-mcp", version: "1.0.0" });

server.tool("full_website_audit", { url: z.string().url() }, async ({ url }) => ({
  content: [{ type: "text", text: JSON.stringify(await callRapidApi("web-document-toolkit-api.p.rapidapi.com", "/v1/full-audit", { url }), null, 2) }],
}));

server.tool("extract_brand_kit", { url: z.string().url() }, async ({ url }) => ({
  content: [{ type: "text", text: JSON.stringify(await callRapidApi("web-document-toolkit-api.p.rapidapi.com", "/v1/brand-extract", { url }), null, 2) }],
}));

server.tool("url_to_markdown", { url: z.string().url() }, async ({ url }) => ({
  content: [{ type: "text", text: JSON.stringify(await callRapidApi("url-to-markdown-rag-content-api.p.rapidapi.com", "/v1/read", { url }), null, 2) }],
}));

server.tool("rag_chunk_url", { url: z.string().url(), chunk_size: z.number().default(1000) }, async ({ url, chunk_size }) => ({
  content: [{ type: "text", text: JSON.stringify(await callRapidApi("url-to-markdown-rag-content-api.p.rapidapi.com", "/v1/chunk", { url, chunk_size }), null, 2) }],
}));

server.tool("validate_email", { email: z.string() }, async ({ email }) => ({
  content: [{ type: "text", text: JSON.stringify(await callRapidApi("email-domain-deliverability-api1.p.rapidapi.com", "/v1/validate-email", { email }), null, 2) }],
}));

server.tool("domain_deliverability", { domain: z.string() }, async ({ domain }) => ({
  content: [{ type: "text", text: JSON.stringify(await callRapidApi("email-domain-deliverability-api1.p.rapidapi.com", "/v1/domain-deliverability", { domain }), null, 2) }],
}));

await server.connect(new StdioServerTransport());
