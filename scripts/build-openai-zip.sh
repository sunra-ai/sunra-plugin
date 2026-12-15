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
# the copy of openai/skills/ that goes in is checked against the blitz clone named by
# SUNRA_BLITZ, at SUNRA_BLITZ_REF (default origin/main).
set -euo pipefail

cd "$(dirname "$0")/.."

if [[ -z "${SUNRA_BLITZ:-}" ]]; then
  echo "SUNRA_BLITZ is not set. Point it at a local clone of Sunra's backend repository (blitz):" >&2
  echo "  SUNRA_BLITZ=/path/to/blitz bash scripts/build-openai-zip.sh" >&2
  echo "openai/skills/ is checked against it before it is packed." >&2
  exit 1
fi
# SUNRA_BLITZ_REF is the blitz ref the skills are checked against. It defaults to origin/main,
# what production runs; set origin/dev only for a test build, never for the ZIP you upload.
ref="${SUNRA_BLITZ_REF:-origin/main}"

# The skills name tools that blitz commits add to the ChatGPT entry; the ref must contain them
# (openai/chatgpt-tools.txt lists them as "requires-blitz-commit"). The instructions themselves are
# the same on dev and main, so checking the text alone would not catch a ref without the tools.
required="$(sed -n 's/^# requires-blitz-commit: *\([0-9a-f]\{40\}\) *$/\1/p' openai/chatgpt-tools.txt)"
if [[ -z "$required" ]]; then
  echo "openai/chatgpt-tools.txt has no requires-blitz-commit line." >&2
  exit 1
fi
for commit in $required; do
  if ! git -C "$SUNRA_BLITZ" merge-base --is-ancestor "$commit" "$ref" 2>/dev/null; then
    echo "$ref does not contain blitz $commit, which adds the tools the skills use (or the clone lacks it: fetch)." >&2
    echo "Build the ZIP to upload once that commit is in production; for a test build set SUNRA_BLITZ_REF=origin/dev." >&2
    exit 1
  fi
done

out="dist/sunra-openai-plugin.zip"
mkdir -p dist
rm -f "$out"

stage="$(mktemp -d)"
trap 'rm -rf "$stage"' EXIT

# Copy the skills first and check that copy: what is checked is what is packed.
cp -R openai/skills "$stage/skills"
node scripts/build-openai-skills.mjs --blitz "$SUNRA_BLITZ" --ref "$ref" --check --dir "$stage/skills"
rm -f "$stage/skills/SOURCE.md"   # where the skills came from: kept in the repo, not packed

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
echo "Upload it only once production's ChatGPT entry lists the Studio and Drama tools (their switches on)." >&2
