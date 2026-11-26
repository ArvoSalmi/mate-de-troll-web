import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
      "name": "web",
      "compatibilityDate": "2026-11-26",
    "observability": {
        "enabled": true,
        "traces": { "enabled": true }
    }
  }
} satisfies CloudflareConfig;
