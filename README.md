# Firia plugin marketplace

Firia's Claude plugins.

## firia-studio

This plugin connects a Firia studio folder to Firia's marketing connector. It contains:

- **The connector:** `https://marketing-mcp.firia.ai/mcp`. You sign in with your Firia login, and you see only your own brands.
- **Two hooks:** studio status at the start of a session, and a handoff note before compaction. They run only inside a Firia studio folder and do nothing anywhere else.

The skills and brand files live in your studio folder, not in this plugin.

**Install (Claude desktop / Cowork):** go to Customize → Plugins → Add marketplace, enter `firia-ai/firia-marketplace`, then install **firia-studio**.

**Install (Claude Code):** run `/plugin marketplace add firia-ai/firia-marketplace`, then `/plugin install firia-studio@firia`.

**Test:** `node --test test/*.mjs`
