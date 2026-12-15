# openai/skills-src

What `scripts/build-openai-skills.mjs` changes in the source texts to make `openai/skills/`, the skills of the OpenAI package. Each file there is its source text from the blitz repository, with the series looks written into the Drama Studio guides' `{{looks}}` marks as the server writes them, every Studio or Drama action name turned into the ChatGPT entry's tool name for it (`set_box` into `ad_set_box`, `generate_pictures` into `drama_generate_pictures`), then with the replacements listed here.

- `manifest.json`: one entry per file of `openai/skills/`: `out` (its path there), `source` (the file in blitz it is made from), `words` (whose tool names its action names become: `studio:ad`, `studio:director`, `studio:shorts` or `drama`), `edits` (its replacements, below) and, for a `SKILL.md`, the `name` and `description` of its YAML header. The description is what the model reads to choose a skill: say when to use it.
- `<out path>.edits.txt`: the replacements for that file, applied in order after the action names have become tool names, so write them with tool names:

  ```
  ~~~ replace: <label>
  <the exact text, one or more lines>
  ~~~ with
  <what replaces it, zero or more lines>
  ~~~ end
  ```

  The text must be in the file exactly once, or, with `~~~ replace (<n>): <label>`, exactly n times (all of them are replaced). Otherwise nothing is written and the script names the edit. Lines outside a block are notes: say there why an edit is needed and what it rests on.
- `non-tool-words.txt`: the snake_case words a skill may carry that are not tools (input and answer fields, values, codes). The script stops at any other snake_case word that is not a tool in `openai/chatgpt-tools.txt`.
- `not-on-chatgpt.txt`: tools of other entries, page-only actions and tools behind a switch, which a skill must never name.

After a change here, make the skills again and commit `openai/skills/` with it:

```bash
node scripts/build-openai-skills.mjs --blitz /path/to/blitz
```
