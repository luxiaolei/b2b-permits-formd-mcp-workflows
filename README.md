# B2B Permits, Texas New Businesses & SEC Form D Funding — MCP & n8n Starter Workflows

Ready-to-import **Claude Desktop / Cursor MCP configs**, **n8n Slack automation workflows**, and **Node.js starter scripts** for the live pure-HTTP Apify B2B datasets published by **[IntelliFin Data](https://apify.com/intellifin-data)**.

> **Official MCP Registry**: Verified active at [`io.github.luxiaolei/b2b-permits-formd-mcp-workflows`](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.luxiaolei/b2b-permits-formd-mcp-workflows) (`v1.0.0`, Streamable HTTP).  
> **Want Managed Daily 8:00 AM Signals Without Configuring Actors?**  
> Subscribe to **[Morning 8AM Signal Pipeline ($399–$799/mo)](https://money-scout-cws-license.ab-claudecodegate.workers.dev/signal-pipeline)** for deduplicated, threshold-filtered US commercial permits, Texas new businesses, and SEC Form D executive leads pushed directly to Slack, HubSpot, or email.

## Included Live MCP & Apify Actors (`PAY_PER_EVENT`, Zero Proxy Overhead)

| Actor | Official Public Data Sources | Standby MCP Tools | Apify Store URL |
|---|---|---|---|
| **US Building Permits & Contractor Leads** | NYC DOB (`rbx6-tga4`), Chicago (`ydr8-5enu`), Austin (`3syk-w9eu`), San Francisco (`i98e-djp9`) | `search_building_permits`, `get_high_value_commercial_permits` | https://apify.com/intellifin-data/us-building-permits-mcp |
| **Texas Business Permits & TDLR Contractors** | TX Comptroller Sales Tax (`9cir-efmm`), TX TDLR Licenses (`7358-krk7`) | `search_texas_sales_tax_permits`, `search_texas_tdlr_licenses` | https://apify.com/intellifin-data/texas-business-permits-mcp |
| **SEC EDGAR Form D Funding & Executive KYB** | SEC EDGAR `efts.sec.gov` + `<edgarSubmission>` XML | `search_sec_form_d_filings`, `get_form_d_executives` | https://apify.com/intellifin-data/sec-form-d-kyb-mcp |

## 1. Claude Desktop / Cursor MCP Setup
Copy [`configs/claude_desktop_config.json`](./configs/claude_desktop_config.json) and replace `${APIFY_TOKEN}` with your Apify Personal API token:

```json
{
  "mcpServers": {
    "apify-intellifin-b2b": {
      "type": "streamable-http",
      "url": "https://mcp.apify.com/?actors=intellifin-data/us-building-permits-mcp,intellifin-data/texas-business-permits-mcp,intellifin-data/sec-form-d-kyb-mcp",
      "headers": {
        "Authorization": "Bearer ${APIFY_TOKEN}"
      }
    }
  }
}
```

## 2. Importable n8n Daily 8AM Slack Digest
Import [`workflows/n8n-daily-sec-formd-and-permits.json`](./workflows/n8n-daily-sec-formd-and-permits.json) into n8n and set `APIFY_TOKEN` + `SLACK_WEBHOOK_URL` environment variables to pull weekday `$1M+` SEC Form D funding rounds and `$100k+` commercial building permits automatically.

## 3. Node.js 22+ Quick CLI Starter
```bash
APIFY_TOKEN=apify_api_... node scripts/query-apify-b2b.mjs sec
APIFY_TOKEN=apify_api_... node scripts/query-apify-b2b.mjs permits
APIFY_TOKEN=apify_api_... node scripts/query-apify-b2b.mjs texas
```

---
More developer & GTM tools from **IntelliFin Limited** (Hong Kong):
- Chrome Web Store: [AdScope — Meta Ad Library CSV & Media Exporter](https://chromewebstore.google.com/detail/adscope-%E2%80%94-meta-ad-library/jmigcgdcpoghgkbokfelloifipklndbf) · [ASINPulse — Amazon Bulk ASIN, Price, BSR & Review Exporter](https://chromewebstore.google.com/detail/asinpulse-%E2%80%94-amazon-bulk-a/gcjhpekakbcemolnbmplaaaankbhdmoi)
- Lemon Squeezy -> Stripe License Compatibility Bridge: https://github.com/luxiaolei/lemon-squeezy-stripe-license-spec
