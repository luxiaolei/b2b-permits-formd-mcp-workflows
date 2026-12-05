# B2B Permits, Texas New Businesses & SEC Form D MCP + n8n Workflows

> Prefer automated weekday 8AM Slack/HubSpot permit & SEC Form D feeds without $499-$1,500/mo enterprise contracts or credit-card trials? Free MIT MCP/n8n configs below, or $399/mo managed Signal Pipeline at https://tools.intellifin.org/signal-pipeline

<p align="center">
  <a href="https://tools.intellifin.org/signal-pipeline"><img src="./assets/signal_pipeline_preview.png" alt="Morning 8AM Signal Pipeline & B2B Permits MCP" width="760" /></a>
</p>

**Hosted Endpoints & Connectors**: [**Glama MCP Connector**](https://glama.ai/mcp/connectors/io.github.luxiaolei/b2b-permits-formd-mcp-workflows) | [**Official MCP Registry (`v1.0.0`)**](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.luxiaolei/b2b-permits-formd-mcp-workflows) | [**Apify Pay-Per-Event Actors**](https://apify.com/intellifin-data) | [**Managed 8AM Slack/HubSpot Feed (`$399/mo`)**](https://tools.intellifin.org/signal-pipeline)

Connect Claude Desktop, Cursor, or Node 22+ to live US permit & SEC Form D executive leads in 30 seconds:
```bash
git clone https://github.com/luxiaolei/b2b-permits-formd-mcp-workflows && cd b2b-permits-formd-mcp-workflows && APIFY_TOKEN=apify_api_... node scripts/query-apify-b2b.mjs sec
```

| Workflow Option | Target Data | Typical Enterprise SaaS | IntelliFin B2B Price |
|---|---|---|---|
| **Apify Standby MCP Actors (`MIT` configs)** | NYC/Chicago/Austin/SF Permits, TX Sales Tax & TDLR, SEC Form D KYB | `$49-$299/mo` lead databases | **Pay-per-event (`apify.com`)** |
| **n8n Weekday 8AM Slack Digest** | Automated `$1M+` Form D + `$100k+` Commercial Permits | Manual Zapier/ops builds | **Free JSON in `workflows/`** |
| **Morning 8AM Signal Pipeline** | Deduplicated daily feed direct to Slack / HubSpot / Email | `$499-$1,500/mo` B2B data | **`$399-$799/mo` ([Subscribe](https://tools.intellifin.org/signal-pipeline))** |

> **Official MCP Registry (`v1.0.0`)**: Active at [`io.github.luxiaolei/b2b-permits-formd-mcp-workflows`](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.luxiaolei/b2b-permits-formd-mcp-workflows) · Apify Store: [`intellifin-data`](https://apify.com/intellifin-data)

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
- Chrome Web Store: [AdScope : Meta Ad Library CSV & Media Exporter](https://chromewebstore.google.com/detail/adscope-%E2%80%94-meta-ad-library/jmigcgdcpoghgkbokfelloifipklndbf) · [ASINPulse : Amazon Bulk ASIN, Price, BSR & Review Exporter](https://chromewebstore.google.com/detail/asinpulse-%E2%80%94-amazon-bulk-a/gcjhpekakbcemolnbmplaaaankbhdmoi)
- Lemon Squeezy -> Stripe License Compatibility Bridge: https://github.com/luxiaolei/lemon-squeezy-stripe-license-spec
