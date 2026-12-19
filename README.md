# Sunra plugin

Generate images, video, audio and 3D models with [Sunra](https://sunra.ai) from Cursor, Claude and other AI apps. This plugin connects your agent to the Sunra MCP server at `https://mcp.sunra.ai`.

## How it works

The plugin only registers the Sunra MCP server with your agent. It contains no scripts, hooks or binaries, and nothing runs on your machine. When you ask your agent to make something, the agent sends your prompt, and any reference files you choose to provide, to `https://mcp.sunra.ai`.

The first time you use it, you sign in to Sunra in your browser and click Allow. No API key is needed, and this repository holds no credentials. Every app you allow is listed under Connected apps in your Sunra account, where you can disconnect it at any time.

Generations use the same credits as the Sunra web app, from the same account.

## Usage

After you install the plugin and sign in, ask your agent to make something with Sunra. For example:

- "Generate an image of a red fox in a snowy forest with Sunra."
- "Make a short video of ocean waves at sunset with Sunra."
- "How many Sunra credits would a 10-second video cost?"
- "Check my Sunra credit balance."

## Install in Gemini CLI or Antigravity

```bash
gemini extensions install https://github.com/sunra-ai/sunra-plugin
agy plugin install https://github.com/sunra-ai/sunra-plugin
```

The first command is for Gemini CLI, the second for the Antigravity CLI.

## The OpenAI package (ChatGPT and Codex)

The ZIP uploaded to OpenAI is built by `scripts/build-openai-zip.sh`. Its `.mcp.json` points at Sunra's ChatGPT entry (`https://mcp.sunra.ai/chatgpt`), and it carries skills written for that entry's tools. They live under `openai/`, not in a root `skills/` folder, so the other apps, which connect to the full server, do not load them:

- `openai/skills/`: the skills, packed as `skills/` and declared only in the packed `.codex-plugin/plugin.json`. They are generated: do not edit them by hand.
- `openai/skills-src/`: how each skill is made from its source text, with the replacements for ChatGPT (see `openai/skills-src/README.md`).
- `openai/chatgpt-tools.txt`: the tools a skill may name.

The skills are made from the instructions in Sunra's backend repository (blitz). After those change, fetch your blitz clone and make the skills again:

```bash
node scripts/build-openai-skills.mjs --blitz /path/to/blitz                  # reads origin/dev
node scripts/build-openai-skills.mjs --blitz /path/to/blitz --ref origin/main
node scripts/build-openai-skills.mjs --blitz /path/to/blitz --check          # compares, writes nothing
```

To build the ZIP:

```bash
SUNRA_BLITZ=/path/to/blitz bash scripts/build-openai-zip.sh
```

It checks the skills it packs against `origin/main`, what production runs, and stops when that ref does not contain the blitz commit that adds the Studio and Drama tools (`requires-blitz-commit` in `openai/chatgpt-tools.txt`). For a test build before then, set `SUNRA_BLITZ_REF=origin/dev`; do not upload that ZIP. Upload only once production's ChatGPT entry lists those tools.

## Requirements

- A [Sunra](https://sunra.ai) account
- Internet access

## Support

- Documentation: https://sunra.ai/mcp
- Server Card: https://mcp.sunra.ai/.well-known/mcp/server-card.json
- Email: support@sunra.ai

## Official MCP Registry

`server.json` contains the [Official MCP Registry](https://registry.modelcontextprotocol.io/) manifest for the hosted Streamable HTTP server at `https://mcp.sunra.ai` (OAuth 2.1, no local installation required).

## License

This repository is licensed under the [MIT License](./LICENSE), except as stated under "Trademarks and brand assets" below. Copyright (c) 2026 Second Enlightenment Global Private Limited.

## Trademarks and brand assets

"Sunra" and the Sunra logo are trademarks of Sunra (Second Enlightenment Global Private Limited) and/or its affiliates. The Sunra name, the logo and the brand files in [`assets/`](./assets) are **not** licensed under the MIT License, and the MIT License grants no rights in them. They are included only so that this plugin can be displayed in plugin marketplaces and directories. All rights in them are reserved.

You may use the name "Sunra" to accurately describe this plugin or the Sunra service, for example "works with Sunra" or "a fork of the Sunra plugin". If you fork or redistribute this plugin, remove the Sunra logo, give your version a name of its own, and do not suggest that it is made, endorsed or supported by Sunra. For any other use, contact support@sunra.ai.

## Service terms

This license covers the files in this repository only. Use of the Sunra service and API, and the content you generate with them, is governed by the [Sunra Terms of Service](https://sunra.ai/terms-of-use) and [Privacy Policy](https://sunra.ai/privacy-policy).
