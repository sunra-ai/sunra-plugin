#!/usr/bin/env bash
# Builds the ZIP uploaded at platform.openai.com/plugins (ChatGPT and Codex).
# Only the Codex layout goes in: the root plugin.json (Antigravity) is left out so
# the importer reads .codex-plugin/plugin.json.
#
# The ZIP's .mcp.json points at the ChatGPT entry (https://mcp.sunra.ai/chatgpt),
# not the .mcp.json in this repo: Claude Code and Cursor read the repo's file and
# keep the full server at https://mcp.sunra.ai.
#
# The ZIP also carries the skills for the ChatGPT entry's tools: openai/skills/,
# packed as skills/, declared only in the packed plugin.json ("skills": "./skills/").
# They stay out of the repo's root skills/ and its .codex-plugin/plugin.json, which
# the other apps and a local Codex install read with the full server. Before packing,
# openai/skills/ is checked against the blitz clone named by SUNRA_BLITZ.
set -euo pipefail

cd "$(dirname "$0")/.."

if [[ -z "${SUNRA_BLITZ:-}" ]]; then
  echo "SUNRA_BLITZ is not set. Point it at a local clone of Sunra's backend repository (blitz):" >&2
  echo "  SUNRA_BLITZ=/path/to/blitz bash scripts/build-openai-zip.sh" >&2
  echo "openai/skills/ is checked against it before it is packed." >&2
  exit 1
fi
# SUNRA_BLITZ_REF picks the blitz ref the skills are checked against (default origin/dev);
# build the ZIP you upload with the ref that is live in production, e.g. origin/main.
node scripts/build-openai-skills.mjs --blitz "$SUNRA_BLITZ" --ref "${SUNRA_BLITZ_REF:-origin/dev}" --check

out="dist/sunra-openai-plugin.zip"
mkdir -p dist
rm -f "$out"

stage="$(mktemp -d)"
trap 'rm -rf "$stage"' EXIT

files=(
  .codex-plugin/plugin.json
  assets/icon.png
  assets/logo.png
  assets/logo-dark.png
  assets/README.md
  LICENSE
  README.md
)
for f in "${files[@]}"; do
  mkdir -p "$stage/$(dirname "$f")"
  cp "$f" "$stage/$f"
done

cat > "$stage/.mcp.json" <<'JSON'
{
  "mcpServers": {
    "sunra": {
      "type": "http",
      "url": "https://mcp.sunra.ai/chatgpt"
    }
  }
}
JSON

cp -R openai/skills "$stage/skills"
rm -f "$stage/skills/SOURCE.md"   # where the skills came from: kept in the repo, not packed
# Declare the skills in the packed manifest only, right after mcpServers.
node -e '
const fs = require("fs");
const file = process.argv[1];
const manifest = JSON.parse(fs.readFileSync(file, "utf8"));
if ("skills" in manifest) throw new Error(".codex-plugin/plugin.json already has \"skills\"");
const packed = {};
for (const [key, value] of Object.entries(manifest)) {
  packed[key] = value;
  if (key === "mcpServers") packed.skills = "./skills/";
}
if (!("skills" in packed)) packed.skills = "./skills/";
fs.writeFileSync(file, JSON.stringify(packed, null, 2) + "\n");
' "$stage/.codex-plugin/plugin.json"

(cd "$stage" && zip -X -q -r "$OLDPWD/$out" .codex-plugin/plugin.json .mcp.json "${files[@]:1}" skills)
echo "$out"
