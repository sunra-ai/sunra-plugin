#!/usr/bin/env node
// Builds openai/skills/, the skills packed into the OpenAI package (ChatGPT and Codex), from the
// instructions the Sunra server keeps in the blitz repository.
//
//   node scripts/build-openai-skills.mjs --blitz <path> [--ref <ref>] [--check]
//
// Each file is made the same way: its source text (read with `git -C <blitz> show <ref>:<path>`),
// with each Studio or Drama action name turned into the ChatGPT entry's tool name for it, then
// with the replacements listed in openai/skills-src/ for that file. openai/skills-src/manifest.json
// says which source each file comes from.
//
// The tool names follow the ChatGPT entry's own rules (blitz apps/backend/src/lib/mcp/
// chatgpt-studio-tools.ts: chatgptStudioToolName, chatgptStudioWords, chatgptDramaWords),
// rewritten here in plain Node so nothing of blitz is loaded. The action names are the ones
// openai/chatgpt-tools.txt lists with a Studio or Drama prefix.
//
// Nothing is written unless every replacement applies and every check passes:
//   - no file names run_command, get_command, read_guide or ask_user;
//   - every snake_case name in a file is a tool of openai/chatgpt-tools.txt, or a field, value or
//     code listed in openai/skills-src/non-tool-words.txt; none is a Studio or Drama action name
//     without its prefix, and none is a tool of openai/skills-src/not-on-chatgpt.txt;
//   - each SKILL.md opens with a YAML header that has its name and description.
//
// --check makes the files in a temporary directory and compares them with openai/skills/, without
// writing there: it exits with 1 when they differ. Only the commit and ref recorded in
// openai/skills/SOURCE.md may differ, when the source files themselves are the same.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OPENAI = path.join(ROOT, 'openai');
const SRC = path.join(OPENAI, 'skills-src');
const OUT = path.join(OPENAI, 'skills');
const TOOLS_FILE = path.join(OPENAI, 'chatgpt-tools.txt');
const NON_TOOL_FILE = path.join(SRC, 'non-tool-words.txt');
const NOT_ON_CHATGPT_FILE = path.join(SRC, 'not-on-chatgpt.txt');
const MANIFEST_FILE = path.join(SRC, 'manifest.json');
const SOURCE_NOTE = 'SOURCE.md';

/** Names no skill may carry, in any form. */
const FORBIDDEN = ['run_command', 'get_command', 'read_guide', 'ask_user'];

/** The Studios, in the order of blitz's APP_STUDIO_COMMANDS (app-studio-commands/switch.ts). */
const STUDIOS = ['ad', 'director', 'shorts'];
const SHARED_PREFIX = 'studio';
const DRAMA_PREFIX = 'drama';

/**
 * A whole snake_case word, as the server matches it when it renames actions (chatgpt-studio-tools.ts
 * SNAKE_WORD): `set_box`, and `ad_set_box` as one word, never its tail.
 */
const SNAKE_WORD = /(?<![A-Za-z0-9_])[a-z]+(?:_[a-z]+)+(?![A-Za-z0-9_])/g;
/** What the checks read as a name: the same, digits allowed (`create_model3d`). */
const NAME = /(?<![A-Za-z0-9_])[a-z][a-z0-9]*(?:_[a-z0-9]+)+(?![A-Za-z0-9_])/g;

const rel = (file) => path.relative(ROOT, file);
/** The characters a path or ref may have: what SOURCE.md writes into its code spans stays plain. */
const PLAIN_PATH = /^[A-Za-z0-9._\/-]+$/;

function stop(lines) {
  for (const line of [].concat(lines)) console.error(line);
  process.exit(1);
}

const USAGE = `Usage: node scripts/build-openai-skills.mjs --blitz <path to a blitz clone> [--ref <ref>] [--check [--dir <folder>]]

  --blitz  a local clone of Sunra's backend repository (blitz); it is only read
  --ref    the commit to read the sources from (default origin/dev; fetch first to read the latest)
  --check  compare openai/skills/ with what --ref makes, and write nothing
  --dir    with --check: compare this folder instead of openai/skills/ (the ZIP build checks the copy it packs)`;

function parseArgs(argv) {
  const options = { blitz: undefined, ref: 'origin/dev', check: false, dir: undefined };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      console.log(USAGE);
      process.exit(0);
    } else if (arg === '--check') options.check = true;
    else if (arg === '--blitz' || arg === '--ref' || arg === '--dir') {
      const value = argv[i + 1];
      if (value === undefined || value.startsWith('--')) stop([`${arg} needs a value.`, USAGE]);
      options[arg.slice(2)] = value;
      i += 1;
    } else if (/^--(blitz|ref|dir)=/.test(arg)) {
      const [key, ...value] = arg.slice(2).split('=');
      options[key] = value.join('=');
    } else stop([`Unknown argument: ${arg}`, USAGE]);
  }
  if (!options.blitz) stop(['--blitz is required.', USAGE]);
  if (!options.ref) stop(['--ref is empty.', USAGE]);
  // The ref is written into SOURCE.md: plain ref characters only.
  if (!PLAIN_PATH.test(options.ref)) stop([`--ref ${options.ref}: use a branch, tag or commit name (letters, digits, . _ / -).`, USAGE]);
  if (options.dir !== undefined && (!options.check || !options.dir)) stop(['--dir goes with --check, and needs a folder.', USAGE]);
  return options;
}

function git(blitz, args) {
  try {
    return execFileSync('git', ['-C', blitz, ...args], {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (error) {
    const said = (error.stderr || error.message || '').toString().trim();
    return stop(`git -C ${blitz} ${args.join(' ')} failed: ${said}`);
  }
}

/** The names of a list file: one a line, "#" starts a comment. */
function readNames(file) {
  if (!fs.existsSync(file)) stop(`${rel(file)} is missing.`);
  const names = [];
  const problems = [];
  fs.readFileSync(file, 'utf8')
    .split('\n')
    .forEach((raw, index) => {
      const line = raw.replace(/#.*/, '').trim();
      if (!line) return;
      if (!/^[a-z][a-z0-9_]*$/.test(line))
        problems.push(`${rel(file)}:${index + 1}: "${line}" is not a snake_case name.`);
      else if (names.includes(line))
        problems.push(`${rel(file)}:${index + 1}: "${line}" is listed twice.`);
      else names.push(line);
    });
  if (problems.length) stop(problems);
  return names;
}

/* ───────────────────────── Tool names ───────────────────────── */

/** The Studio and Drama action names, read from the prefixed tools of the ChatGPT list. */
function actionsOf(tools) {
  const strip = (prefix) =>
    tools.filter((one) => one.startsWith(`${prefix}_`)).map((one) => one.slice(prefix.length + 1));
  const shared = strip(SHARED_PREFIX);
  const own = Object.fromEntries(STUDIOS.map((studio) => [studio, strip(studio)]));
  const drama = strip(DRAMA_PREFIX);
  if (!shared.length || STUDIOS.some((studio) => !own[studio].length) || !drama.length)
    stop(`${rel(TOOLS_FILE)} lists no Studio or no Drama tools: the action names come from them.`);
  const studio = new Set([...shared, ...STUDIOS.flatMap((one) => own[one])]);
  return { shared, own, studio, drama: new Set(drama) };
}

/** chatgptStudioToolName: the five shared actions take "studio_", the rest the Studio's own. */
function studioToolName(actions, studio, action) {
  return `${actions.shared.includes(action) ? SHARED_PREFIX : studio}_${action}`;
}

/**
 * chatgptStudioWords' table for text written for `studio`: every Studio's actions; an action every
 * Studio has its own of (set_box, read_catalogue) only as this Studio's tool.
 */
function studioRenames(actions, studio) {
  const appActions = (one) => [...actions.shared, ...actions.own[one]];
  const names = new Map();
  for (const other of STUDIOS)
    for (const action of appActions(other)) {
      const everyStudioHasItsOwn =
        !actions.shared.includes(action) && STUDIOS.every((one) => appActions(one).includes(action));
      if (everyStudioHasItsOwn && other !== studio) continue;
      names.set(action, studioToolName(actions, other, action));
    }
  return names;
}

/** chatgptDramaWords' table: every drama action as "drama_<action>". */
function dramaRenames(actions) {
  return new Map([...actions.drama].map((action) => [action, `${DRAMA_PREFIX}_${action}`]));
}

const renamed = (text, names) => text.replace(SNAKE_WORD, (word) => names.get(word) ?? word);

/* ───────────────────────── Drama looks ───────────────────────── */

/**
 * The marks the server fills with the series looks before a Drama Studio guide is handed out
 * (blitz drama-studio/agent/harness/looks.ts fillLooks, called by server/catalogue.ts dramaGuide),
 * filled the same way here from the same two files.
 */
const LOOK_MARKS = ['{{looks}}', '{{looks_light}}', '{{look_ids}}'];
const LOOK_RULES = 'apps/backend/src/lib/drama-studio/agent/harness/rules.json';
const LOOK_STYLES = 'apps/backend/src/lib/drama-studio/model/styles.ts';

/** agentLooks: rules.json's looks, each named as the page's DRAMA_STYLES names it. */
function agentLooks(read) {
  let rules;
  try {
    rules = JSON.parse(read(LOOK_RULES));
  } catch (error) {
    stop(`${LOOK_RULES} is not JSON: ${error.message}`);
  }
  if (!Array.isArray(rules?.looks)) stop(`${LOOK_RULES} has no "looks" list.`);
  const styles = read(LOOK_STYLES);
  return rules.looks.map((entry) => {
    const id = String(entry.id ?? '');
    const quoted = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const style = new RegExp(`\\bid: ["']${quoted}["'],\\s*name: ["']([^"'\\n]+)["']`).exec(styles);
    if (!style)
      stop(`The look "${id}" of ${LOOK_RULES} is not in ${LOOK_STYLES} as "id: ..., name: ..." (did the file change?).`);
    const light = ['bright', 'dark', 'any'].includes(entry.light) ? entry.light : 'any';
    return { id, name: style[1], suits: String(entry.suits ?? '').trim(), light };
  });
}

function fillLooks(text, looks) {
  const named = looks.map((look) => (look.suits ? `${look.name} (${look.suits})` : look.name)).join(', ');
  const names = (light) =>
    looks
      .filter((look) => look.light === light)
      .map((look) => look.name)
      .join(', ');
  const bright = names('bright');
  const dark = names('dark');
  const lightRule = [
    bright
      ? `Bright looks (${bright}) get daylight and well-lit rooms; set a scene at night or in the dark only when the idea needs it, and their rooms may keep the ceiling lights on at night.`
      : '',
    dark ? `Dark looks (${dark}) take lamplight and night freely.` : '',
  ]
    .filter(Boolean)
    .join(' ');
  return text
    .replaceAll('{{looks}}', named)
    .replaceAll('{{looks_light}}', lightRule)
    .replaceAll('{{look_ids}}', looks.map((look) => look.id).join(', '));
}

/* ───────────────────────── Manifest and edits ───────────────────────── */

const WORDS = ['studio:ad', 'studio:director', 'studio:shorts', 'drama'];

/** A description is written as a plain YAML scalar: nothing in it may need quoting. */
function plainYaml(value) {
  return (
    typeof value === 'string' &&
    value.length > 0 &&
    value === value.trim() &&
    !/[\n\r\t]/.test(value) &&
    !/: |\s#/.test(value) &&
    !value.endsWith(':') &&
    !/^[-?:,[\]{}#&*!|>'"%@`]/.test(value)
  );
}

function readManifest() {
  if (!fs.existsSync(MANIFEST_FILE)) stop(`${rel(MANIFEST_FILE)} is missing.`);
  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
  } catch (error) {
    stop(`${rel(MANIFEST_FILE)} is not valid JSON: ${error.message}`);
  }
  const files = manifest?.files;
  if (!Array.isArray(files) || !files.length) stop(`${rel(MANIFEST_FILE)}: "files" must be a list.`);
  const problems = [];
  const outs = new Set();
  files.forEach((file, index) => {
    const at = `${rel(MANIFEST_FILE)} files[${index}]`;
    const safe = (value) =>
      typeof value === 'string' &&
      value.length > 0 &&
      PLAIN_PATH.test(value) &&
      !path.isAbsolute(value) &&
      path.posix.normalize(value) === value &&
      !value.startsWith('..');
    if (!safe(file.out)) problems.push(`${at}: "out" must be a relative path inside openai/skills.`);
    else if (outs.has(file.out)) problems.push(`${at}: "${file.out}" is listed twice.`);
    else if (file.out === SOURCE_NOTE) problems.push(`${at}: "${SOURCE_NOTE}" is written by the script.`);
    outs.add(file.out);
    if (!safe(file.source)) problems.push(`${at}: "source" must be a path in the blitz repository.`);
    if (!safe(file.edits)) problems.push(`${at}: "edits" must be a path inside openai/skills-src.`);
    if (!WORDS.includes(file.words)) problems.push(`${at}: "words" must be one of ${WORDS.join(', ')}.`);
    const isSkill = typeof file.out === 'string' && path.posix.basename(file.out) === 'SKILL.md';
    if (isSkill) {
      const name = path.posix.dirname(file.out);
      if (file.name !== name || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64)
        problems.push(`${at}: "name" must be the skill's folder, "${name}" (lowercase words and hyphens, at most 64 characters).`);
      if (!plainYaml(file.description) || file.description.length > 1024)
        problems.push(`${at}: "description" must be one line of at most 1024 characters with nothing YAML would need quoted (no ": ", " #", leading quote or symbol).`);
    } else if (file.name !== undefined || file.description !== undefined)
      problems.push(`${at}: only a SKILL.md takes "name" and "description".`);
  });
  if (problems.length) stop(problems);
  return files;
}

/**
 * The replacements of one file, in order:
 *
 *   ~~~ replace: <label>
 *   <the exact text, one or more lines>
 *   ~~~ with
 *   <its replacement, zero or more lines>
 *   ~~~ end
 *
 * "~~~ replace (<n>): <label>" replaces a text that must be there exactly n times; plain
 * "~~~ replace" expects it once. Lines outside a block are notes.
 */
function readEdits(file) {
  if (!fs.existsSync(file)) stop(`${rel(file)} is missing.`);
  const edits = [];
  const problems = [];
  let open = null;
  let part = null;
  fs.readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, index) => {
      const at = `${rel(file)}:${index + 1}`;
      if (line.startsWith('~~~')) {
        const start = /^~~~ replace(?: \((\d+)\))?: (\S.*)$/.exec(line);
        if (start) {
          if (open) problems.push(`${at}: a new edit starts before "~~~ end" closed "${open.label}".`);
          const label = start[2].trim();
          if (edits.some((one) => one.label === label)) problems.push(`${at}: the label "${label}" is used twice.`);
          open = { label, count: start[1] ? Number(start[1]) : 1, line: index + 1, from: [], to: [] };
          part = 'from';
          if (open.count < 1) problems.push(`${at}: the count must be 1 or more.`);
        } else if (line === '~~~ with') {
          if (!open || part !== 'from') problems.push(`${at}: "~~~ with" outside an edit.`);
          else part = 'to';
        } else if (line === '~~~ end') {
          if (!open || part !== 'to') problems.push(`${at}: "~~~ end" without "~~~ with" before it.`);
          else {
            const from = open.from.join('\n');
            if (!from) problems.push(`${rel(file)}:${open.line}: edit "${open.label}" replaces an empty text.`);
            edits.push({ ...open, from, to: open.to.join('\n') });
          }
          open = null;
          part = null;
        } else
          problems.push(
            `${at}: unknown marker "${line}" (the markers are "~~~ replace: <label>", "~~~ replace (<n>): <label>", "~~~ with" and "~~~ end").`,
          );
        return;
      }
      if (open) open[part].push(line);
    });
  if (open) problems.push(`${rel(file)}:${open.line}: edit "${open.label}" has no "~~~ end".`);
  if (problems.length) stop(problems);
  return edits;
}

function applyEdits(text, edits, file, problems) {
  let out = text;
  for (const edit of edits) {
    const found = out.split(edit.from).length - 1;
    if (found !== edit.count) {
      problems.push(
        `${rel(file)}:${edit.line}: edit "${edit.label}" did not apply: its text is in the source ${found} time${found === 1 ? '' : 's'}, not ${edit.count}${found === 0 ? ' (the source changed, or the edit has a typo)' : ''}.`,
      );
      continue;
    }
    out = out.split(edit.from).join(edit.to);
  }
  return out;
}

/* ───────────────────────── Checks ───────────────────────── */

function checkLists(lists) {
  const { tools, nonTool, notOnChatgpt, actions } = lists;
  const problems = [];
  const clash = (left, leftName, right, rightName) => {
    for (const name of left)
      if (right.has(name)) problems.push(`"${name}" is in ${leftName} and in ${rightName}.`);
  };
  const toolSet = new Set(tools);
  clash(nonTool, rel(NON_TOOL_FILE), toolSet, rel(TOOLS_FILE));
  clash(nonTool, rel(NON_TOOL_FILE), new Set(notOnChatgpt), rel(NOT_ON_CHATGPT_FILE));
  clash(nonTool, rel(NON_TOOL_FILE), actions.studio, 'the Studio actions');
  clash(nonTool, rel(NON_TOOL_FILE), actions.drama, 'the Drama actions');
  clash(notOnChatgpt, rel(NOT_ON_CHATGPT_FILE), toolSet, rel(TOOLS_FILE));
  for (const name of FORBIDDEN) {
    if (toolSet.has(name)) problems.push(`"${name}" may not be in ${rel(TOOLS_FILE)}.`);
    if (nonTool.includes(name)) problems.push(`"${name}" may not be in ${rel(NON_TOOL_FILE)}.`);
  }
  if (problems.length) stop(problems);
}

/** Every name in a file: allowed, a field, or a problem. */
function checkText(out, text, words, lists, problems) {
  const { toolSet, nonToolSet, notOnChatgptSet, actions } = lists;
  const lines = text.split('\n');
  const seen = new Map();
  const note = (key, line, message) => {
    const one = seen.get(key);
    if (one) one.count += 1;
    else seen.set(key, { line, message, count: 1 });
  };
  lines.forEach((line, index) => {
    for (const name of FORBIDDEN)
      if (line.includes(name)) note(`forbidden ${name}`, index + 1, `names ${name}, which no skill may name`);
    const mark = /\{\{[^}]*\}\}/.exec(line);
    if (mark) note(`mark ${mark[0]}`, index + 1, `keeps the unfilled mark ${mark[0]}`);
    for (const match of line.matchAll(NAME)) {
      const name = match[0];
      if (FORBIDDEN.includes(name)) continue;
      // In a file's own family every action name needs its prefix (create_project in a Studio
      // skill means studio_create_project); in the other family only where it is no tool here.
      const studioText = words.startsWith('studio:');
      const family = [
        { kind: 'Studio', names: actions.studio, own: studioText },
        { kind: 'Drama', names: actions.drama, own: !studioText },
      ].sort((a, b) => Number(b.own) - Number(a.own));
      const bare = family.find(({ names, own }) => names.has(name) && (own || !toolSet.has(name)));
      if (bare) note(name, index + 1, `has the ${bare.kind} action "${name}" without its tool prefix`);
      else if (toolSet.has(name)) continue;
      else if (notOnChatgptSet.has(name))
        note(name, index + 1, `names "${name}", which is not a tool of the ChatGPT entry (${rel(NOT_ON_CHATGPT_FILE)})`);
      else if (!nonToolSet.has(name))
        note(
          name,
          index + 1,
          `has the unknown name "${name}": add it to ${rel(TOOLS_FILE)} if it is a ChatGPT tool, or to ${rel(NON_TOOL_FILE)} if it is a field, value or code`,
        );
    }
  });
  for (const { line, message, count } of seen.values())
    problems.push(`openai/skills/${out}:${line}: ${message}${count > 1 ? ` (${count} times)` : ''}.`);
}

function checkHeader(out, text, file, problems) {
  const header = /^---\nname: (.*)\ndescription: (.*)\n---\n/.exec(text);
  if (!header) {
    problems.push(`openai/skills/${out}: does not open with a YAML header of name and description.`);
    return;
  }
  if (header[1] !== file.name || !header[2].trim())
    problems.push(`openai/skills/${out}: its header must have name "${file.name}" and a description.`);
}

/* ───────────────────────── Making the files ───────────────────────── */

function frontmatter(file) {
  return `---\nname: ${file.name}\ndescription: ${file.description}\n---\n\n`;
}

function sourceNote(ref, commit, made, inputs) {
  const rows = [
    ...made.map(({ out, source, blob }) => `| \`${out}\` | \`${source}\` | \`${blob}\` |`),
    ...inputs.map(({ source, blob }) => `| (the series looks in the Drama Studio guides) | \`${source}\` | \`${blob}\` |`),
  ];
  return [
    '# Where these skills come from',
    '',
    'Made by `scripts/build-openai-skills.mjs` from the instructions in Sunra\'s backend repository (blitz). Do not edit the files in this folder by hand: change `openai/skills-src/` and make them again (see the README).',
    '',
    `- Ref: \`${ref}\``,
    `- Commit: \`${commit}\``,
    '',
    '| File | Made from | Source blob |',
    '| --- | --- | --- |',
    ...rows,
    '',
  ].join('\n');
}

/** The ref and commit lines of SOURCE.md, which --check does not compare. */
const PROVENANCE = /^- (Ref|Commit): .*$/gm;

function build(options) {
  const blitz = path.resolve(options.blitz);
  if (!fs.existsSync(blitz)) stop(`--blitz ${options.blitz}: no such directory.`);
  let commit = '';
  try {
    commit = execFileSync('git', ['-C', blitz, 'rev-parse', '--verify', '--quiet', `${options.ref}^{commit}`], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    commit = '';
  }
  if (!/^[0-9a-f]{40}$/.test(commit))
    stop(`--ref ${options.ref}: not a commit in ${blitz} (is it a git clone, and was the ref fetched?).`);

  const tools = readNames(TOOLS_FILE);
  const nonTool = readNames(NON_TOOL_FILE);
  const notOnChatgpt = readNames(NOT_ON_CHATGPT_FILE);
  const actions = actionsOf(tools);
  checkLists({ tools, nonTool, notOnChatgpt, actions });
  const lists = {
    toolSet: new Set(tools),
    nonToolSet: new Set(nonTool),
    notOnChatgptSet: new Set(notOnChatgpt),
    actions,
  };
  const renames = {
    drama: dramaRenames(actions),
    ...Object.fromEntries(STUDIOS.map((studio) => [`studio:${studio}`, studioRenames(actions, studio)])),
  };

  const files = readManifest();
  const problems = [];
  const made = [];
  const read = (source) => git(blitz, ['show', `${commit}:${source}`]);
  const blobOf = (source) => git(blitz, ['rev-parse', `${commit}:${source}`]).trim();
  let looks;
  const inputs = [];
  for (const file of files) {
    const edits = readEdits(path.join(SRC, file.edits));
    let source = read(file.source);
    const blob = blobOf(file.source);
    if (file.words === 'drama' && LOOK_MARKS.some((mark) => source.includes(mark))) {
      if (!looks) {
        looks = agentLooks(read);
        for (const one of [LOOK_RULES, LOOK_STYLES]) inputs.push({ source: one, blob: blobOf(one) });
      }
      source = fillLooks(source, looks);
    }
    const worded = renamed(source, renames[file.words]);
    const edited = applyEdits(worded, edits, path.join(SRC, file.edits), problems);
    const body = edited.replace(/\n*$/, '\n');
    const text = path.posix.basename(file.out) === 'SKILL.md' ? frontmatter(file) + body : body;
    checkText(file.out, text, file.words, lists, problems);
    if (path.posix.basename(file.out) === 'SKILL.md') checkHeader(file.out, text, file, problems);
    made.push({ out: file.out, source: file.source, blob, text });
  }
  const note = sourceNote(options.ref, commit, made, inputs);
  for (const name of FORBIDDEN)
    if (note.includes(name)) problems.push(`${SOURCE_NOTE} would name ${name}.`);
  if (problems.length)
    stop([`Nothing was written: ${problems.length} problem${problems.length === 1 ? '' : 's'}.`, ...problems]);
  return { commit, files: [...made.map(({ out, text }) => ({ out, text })), { out: SOURCE_NOTE, text: note }] };
}

function writeAll(dir, files) {
  fs.rmSync(dir, { recursive: true, force: true });
  for (const { out, text } of files) {
    const target = path.join(dir, ...out.split('/'));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, text);
  }
}

/**
 * Writes the files into a new folder next to `dir`, then swaps it in: a failed or stopped write
 * leaves the old folder as it was.
 */
function replaceDir(dir, files) {
  const fresh = `${dir}.new-${process.pid}`;
  const old = `${dir}.old-${process.pid}`;
  fs.rmSync(fresh, { recursive: true, force: true });
  try {
    writeAll(fresh, files);
  } catch (error) {
    fs.rmSync(fresh, { recursive: true, force: true });
    throw error;
  }
  const had = fs.existsSync(dir);
  if (had) fs.renameSync(dir, old);
  try {
    fs.renameSync(fresh, dir);
  } catch (error) {
    if (had) fs.renameSync(old, dir);
    fs.rmSync(fresh, { recursive: true, force: true });
    throw error;
  }
  if (had) fs.rmSync(old, { recursive: true, force: true });
}

function listFiles(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? listFiles(full, base) : [path.relative(base, full).split(path.sep).join('/')];
    })
    .sort();
}

function firstDifference(left, right) {
  const a = left.split('\n');
  const b = right.split('\n');
  for (let i = 0; i < Math.max(a.length, b.length); i += 1) if (a[i] !== b[i]) return i + 1;
  return 0;
}

function check(options, result) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'sunra-openai-skills-'));
  const dir = options.dir ? path.resolve(options.dir) : OUT;
  const label = options.dir ? options.dir.replace(/\/+$/, '') : 'openai/skills';
  const differences = [];
  let movedOnly = false;
  try {
    const fresh = path.join(temp, 'skills');
    writeAll(fresh, result.files);
    const want = listFiles(fresh);
    const have = listFiles(dir);
    for (const one of want.filter((file) => !have.includes(file)))
      differences.push(`${label}/${one}: missing.`);
    for (const one of have.filter((file) => !want.includes(file)))
      differences.push(`${label}/${one}: not made from the source (left over?).`);
    for (const one of want.filter((file) => have.includes(file))) {
      const expected = fs.readFileSync(path.join(fresh, one), 'utf8');
      const actual = fs.readFileSync(path.join(dir, one), 'utf8');
      if (expected === actual) continue;
      if (one === SOURCE_NOTE && expected.replace(PROVENANCE, '') === actual.replace(PROVENANCE, '')) {
        movedOnly = true;
        continue;
      }
      differences.push(`${label}/${one}: differs from what ${options.ref} makes, first at line ${firstDifference(actual, expected)}.`);
    }
  } finally {
    // stop() exits the process at once, so the temporary copy goes before it.
    fs.rmSync(temp, { recursive: true, force: true });
  }
  if (differences.length)
    stop([
      `${label}/ is not what ${options.ref} (${result.commit.slice(0, 12)}) makes:`,
      ...differences,
      `Make it again: node scripts/build-openai-skills.mjs --blitz ${options.blitz} --ref ${options.ref}`,
    ]);
  console.log(`${label}/ is what ${options.ref} (${result.commit.slice(0, 12)}) makes.`);
  if (movedOnly) console.log(`Note: ${SOURCE_NOTE} records another ref or commit; the source files are the same.`);
}

const options = parseArgs(process.argv.slice(2));
const result = build(options);
if (options.check) check(options, result);
else {
  replaceDir(OUT, result.files);
  console.log(`Wrote ${result.files.length} files to openai/skills/ from ${options.ref} (${result.commit.slice(0, 12)}).`);
}
