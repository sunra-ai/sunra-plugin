# Directing and clip prompts

Come here once every reference picture is done, before the first clip prompt is written. Pictures go first: drama_create_clip and drama_update_clip turn away any prompt for a clip that shows something still lacking a finished picture.

The episode's scenes are already there, laid out when the script was analysed (drama_get_episode lists them, `written: false`): each is a clip with its lines, its place and who is in it, and no prompt. Writing the episode is giving each its prompt and its seconds with drama_update_clip. The grouping below still decides how many clips there are: a scene too long for one clip is cut in two (drama_create_clip for the new part, drama_update_clip to shorten the first one's script_lines), and short neighbours in one place are joined (drama_update_clip so one covers both stretches of lines, drama_delete_clip for the other).

Whatever sits inside double quotes, the video model says aloud; whatever image is attached, it draws; and any second left over, it fills with words of its own. No clip can be watched before it is paid for, so get the prompt right before sending it.

## 1. From scenes to clips

Build from the episode's script lines (drama_read_script). Add no fact to the story: not an event, a line, a person, an object or a move to another place. How it is staged is up to you. Never cut, trim or rephrase a spoken line; only the script itself changes it (drama_edit_script), and only when the user says so.

**Episode map.** Settle these once for the episode:

- Hook: as soon as the first establishing shot ends, start in the middle of the hottest action or line, a face partway through speaking or a body bursting in. No quiet arrivals.
- The line that decides a scene is the beat that scene turns on.
- Cliff: the final scene stops on the question still unanswered.
- Punches, used only where the script itself jolts: no more than one speed ramp (a body's impact) for each 45 s of film begun, one dutch angle (footing lost) for each 90 s begun, and one punch of any kind for each 15 s begun.
- A hook is spectacle and nothing else. Cut any shot that exists for someone's allure.

**Grouping.**

- Each clip stays in one place and lasts a whole number of seconds from 4 to 30. Moving to another place always means ending one clip and starting the next.
- Load a clip with back-to-back beats from the same place; a brief scene joins an adjoining scene set in that place. Target 20-30 s; only the clip ahead of a change of place and the final clip come in shorter. Do not pad.
- Break a long scene only once a line has finished, at the listener's reaction; the following clip begins on the other character. No line is split between clips.
- At that join, the following clip begins with the people, held props, sides, postures and body state unchanged and described in identical words. Its opening shot must not share a subject with the shot that closed the clip before, and must sit at least two size steps away from it.
- Establishing shot: the first time a location appears, its opening 1-2 s carry no line. In a street or hall, show background people and no lead. An enclosed place is never shown empty: someone walks in within 1-1.5 s, or the people there are already moving. A location shown before gets no establishing shot.
- The final line stops 2 s short of the clip's end: seconds = where that line ends + 2, rounded up. Fill those 2 s with the action or reaction that follows from it.
- When a clip finishes its scene, end on roughly 1 s of action or reaction and then roughly 1 s on the face of the last speaker, alive, while the camera stays put.
- Cliff: put 3-4 s after the final line. Play the reveal one time, then go close on the face of the person who has yet to decide: a slow push-in lasting 2.5-4 s, one change in the face, then a single quiet second. Cut away before an answer comes.
- Give a fight 2-3 s for each exchange and 6-12 s overall. Give a big effect 3-6 s across 2-4 shots.

**The drama_create_clip call** (drama_update_clip takes the same seconds and prompt for a scene that is already laid out).

```json
{
  "episode": "<the episode's id>",
  "title": "The watch",
  "summary": "Iris sells her father's watch to Teo.",
  "seconds": 13,
  "time_of_day": "Dusk",
  "location": "<the Pawnshop's id>",
  "characters": ["<Iris's id>", "<Teo's id>"],
  "props": ["<the Pocket Watch's id>"],
  "script_lines": { "from": 1, "to": 11 },
  "prompt": "Light: …\nIn frame only: @Iris and @Teo. …\nOpening: …\n…\nPace: …\nS1 0.0-1.4s · …\nAudio:\nS2 (1.6-4.6s) @Iris to @Teo, clipped and proud: \"…\""
}
```

position: where it sits in the episode; omit it to put the clip at the end. script_lines: the range of script lines it covers, first and last both counted; each line goes to one clip only, or is set aside with drama_leave_out and a reason. location, characters and props: the items it attaches, each needing a finished picture; the page numbers the pictures in this sequence: the location, every character who is seen, every prop that counts on screen; never a person who is only heard. Each attached person has to appear in a shot or speak in the clip; otherwise remove them from it (drama_set_clip_cast). prompt: the prompt box (section 5): shots covering the clip without a gap from 0 to seconds, plus each spoken line with its window. When the clip is made, the page assembles the full request from it.

If a creature, a humanoid or a protected person is on screen, every person in that clip gets plain, everyday styling and neutral framing: never a sultry, glamorous, low-cut, form-fitting, seductive or sexy word.

When the scene is romantic in setting (a wedding, an altar, vows, a bedroom, a date, prom, a proposal, or a romance beat), any shot naming both a protected person and an adult gives the distance between the two ("an arm's length apart, not touching", "a few steps apart", "across the room"). In that kind of scene, if the clip has a protected person in it, do not write close-contact wording ("beside her ear", "lips near", "cheek to cheek", "a hand's width", "whispers in her ear", "leans in close") unless a distance is given in the shot.

**Touch and wardrobe, in any language.** For each shot showing a protected person or someone from a barred pair, settle which touch it shows: none, a hand, a hug, a kiss, an embrace, lying together, a caress, or other (a family hug that is not romantic counts as a hug; when a protected person's family embraces them, write it as a hug), and settle whether the shot's wardrobe is revealing (a bare chest, swimwear, underwear, a low neckline). Judge by what is in the shot, in whatever language the script is written; only people in the beat can be the ones touching. Where a protected person or a barred pair is involved, never write a kiss, an embrace, lying together or a caress, and never put revealing wardrobe on a protected person in the shot. Restage such a beat; do not rephrase it to slip through.

## 2. Shot design for the frame

What follows applies to every format; at the close of this section, the block for the series' frame adds the framing, sizes and camera moves particular to it.

**Length and count.**

- Keep most shots to 1-2.5 s. Fast cuts of 0.8-1.2 s are for peaks alone (a blow, a chase, a reveal). Nothing shorter than 0.25 s.
- Let a shot reach about 4 s only for a single unbroken move, a single sentence followed by the listener's beat, or a kiss or an embrace (2.5-4 s).
- Up to 15 s, a clip holds no more than 15 shots; each second beyond that allows one more (30 in a 30 s clip). Spend the longest shot on the turn, not the setup.
- Each shot carries one readable event and no more than two actions; over the whole clip, no more than one key action every 1.5 s (a reciprocal pair, such as a push and the stagger that follows, counts as one).
- Keep a speaker's mouth clear while they talk: nothing eaten or drunk and no hand over the mouth during their Audio window.
- Shoot a walk lasting up to 4 s as a single shot, the camera moving with the body. Break a longer walk into 2-4 jump cuts lasting 1.0-1.2 s, every one starting "Jump cut:".

**Sizes.** From widest to tightest: full, medium wide, medium, medium close, close, extreme close.

- Frame any face that delivers a line or a reaction tight enough to be read; in the shot line, say in words where the bottom of the frame falls (cut at the collarbones).
- Never let more than 5 s go by without a close or extreme close on a face, counting across cuts between clips; an insert of a hand or an object does not count.
- Keep every shot of a person at medium or tighter, apart from the establishing shot and a single wide shot in each scene (1-2 s, no line).
- Shots stay on faces. An insert of a hand or an object is at most one in a clip, for roughly 1 s, and only when it is the beat itself; show any other hand or object in a close shot of the person who holds it. Two are kept only when the script's own beat is the object, and you say so: write "the script's beat" right after "insert" in that shot's camera part (`S9 7.1-8.0s · insert, the script's beat, from above the table, high, static · …`). Never three: the plan check refuses more.
- Two shots of the same person in a row switch viewpoint (front, three-quarter, profile, over the shoulder, from behind, high, low), with a size jump of at least two steps.

**Speaker and reactions.**

- Keep a line on its speaker, who stays on screen for almost all of it. Go to the listener only where the script calls for a reaction, or once per scene at the decisive beat, for 0.5-1 s, lips shut. Do not string silent faces together.

**Positions and eyelines.**

- Place people by depth (near, middle, far) and screen side, not by their own left or right. Each character stays on the same side from cut to cut. Name the distances (arm's length, three steps) and keep them fixed.
- No eyeline ever meets the camera. Whoever is being looked at sits off frame on the side the eyes travel to, or is the soft near shoulder in the foreground. A face looking at another person is three-quarter or profile, and the shot line gives the side of the lens the eyes pass and at what height.
- No frame holds more than two faces in focus.
- Let camera height track power: "slightly low" on the one pushing, "slightly high" on the one giving ground, eye level for equals.

**Camera.** No zooms. Any format may use: moving ahead of or behind a body in motion, handheld during a heated exchange, a slow push-in as a line lands, a pull-out at a shock, a tilt or crane following a body as it rises or falls. Point a static camera at a person only rarely.

**Every shot line.**

- Starts on movement and says what every body is doing. "Listens" does not count as an action.
- Lists every other person in frame by side and depth, along with what occupies each one (Boris soft in the right background by the stove, his eyes on her). When the subject is alone, it says what lies behind them (only the shelves behind him), not who is missing. If a frame names nobody else, the model fills it with people it makes up.
- Never names a thing that is not there: the video model draws what it reads, so "spreads her fingers, the ring finger bare" puts a ring on her hand. Write only what is seen ("@Iris spreads her left hand open in the lamp light"), and let a spoken line carry what is missing.
- When a spoken line must name a thing that is not there ("Where is my ring?"), the model still draws it where it would sit. Keep that place out of every shot of the clip (a missing ring: her hands stay below the frame in every close shot, and no insert of them), and say so at the end of the cast line: "@Iris's hands stay out of every close shot." Name there only what is in this scene: a rule about glasses in a scene with no glasses draws glasses.
- Leaves out any feeling, and every one of these: a breath, sigh, gasp or sob; a mouth that opens; a blush or glow; snaps, jerks, flinches, recoils; flawless or glowing skin; red or wet eyes; readable text.

**Vertical 9:16.**

- Build the staging in depth and height: layers in front and behind, moves toward the lens, rising and falling, faces placed one above another. Put distance between two figures front to back, not side to side. Hold faces and the decisive action at the frame's centre.
- Shoot faces close (cut at the collarbones), not medium close. An extreme close of a face runs from brows to lips, not just the eyes. Save medium for bodies in contact or on the move (running toward or away from the lens, the camera in front of or behind); let over-the-shoulder shots show the space.
- A wide frame takes in just a tall strip of the place: the people seen whole, recognisable by face, clothes and stance, with the place climbing above and behind them and its landmarks arranged in depth, not laid out across the width.
- Keep a moving body in the centre. No pans, no sideways tracks, no arcs.

**Horizontal 16:9.**

- In a horizontal frame, two figures can share a shot side by side, and an exchange can play in a two-shot. Faces can be medium close as well as close.
- You may pan, track sideways and arc.

**Square 1:1.**

- Arrange figures in balance about the centre. In a two-shot, fit both figures and the relation between them within the square, spread only a little sideways. Make deliberate use of negative space and silhouette.
- Faces can be medium close as well as close.
- Avoid tall, stacked compositions and long travel across the frame: keep any pan or sideways track brief.

## 3. Timed speech

- Size a line's Audio window at its words / 3 seconds, plus no more than 0.5 s (sentence breaks and marked pauses must fit in that 0.5 s): drama_check_plan turns down anything longer, because the model uses spare seconds to repeat words. A fast or heated line can go up to 3.5 words a second; anything quicker is turned down. A hesitant line gets the same window: give its pauses over to a reaction or an action.
- Plan snug windows: any spare second inside a window gets an invented word, while a line that runs slightly long just carries on.
- When nothing is written between two lines, start the second 0.1-0.3 s after the first. Leave about 1 s after a written reaction and 1-2 s after an action. If a clip picks up a conversation already under way, its first line begins by 0.5 s.
- Each second falls within an Audio window or within a shot line naming the action that occupies it.
- From your Audio lines, the page writes each speaker's speech budget, lists everyone visible who stays silent in this clip, and lists each shot without speech (section 5); none of this is yours to write.
- Give delivery as one brief manner that holds from first word to last (clipped and cold). Not a chain, not a change, not a word from the line, not a breath, not a pause, not "flat" or "level".
- Never quote the parentheticals in a spoken line ("(beat)", "(sighs)"): turn them into a pause or an action within the shot.
- Quote any given spoken line (4 words or more) in a single clip; a repeat on purpose is a separate line in the script, placed in the clip that plays it.
- Each action line within a clip's range needs a shot to play it: put its action in one of the shot lines.
- Reproduce every line's text without change. Back-to-back lines from one speaker, with nothing in between, form a single Audio line with a single quote. Every spoken line gets one Audio line only, carrying its speaker and its words, and appears in quotes once in the prompt.
- Put each line in quotes a single time, within its own Audio line, and solely in the clip where it plays, and let no word of the line appear in its delivery note: the model speaks every quote and reads out a note sharing a word with its line, so drama_check_plan rejects both. Allow a line roughly words / 3 + 0.5 s, and let no clip run over 6 s with no line, except where a named wordless beat covers the gap; drama_check_plan rejects the first and flags the second, because the model may spend spare seconds repeating a line.
- Each Audio line gives both speaker and listener (`S2 (…) @Olivia to @Emma, tight and quiet: "…"`): the voice the page attaches is the speaker's alone, so the listener must stay in the line. When nobody in the cast hears it, name the listener in words: `S2 (…) @Gus into the telephone, brisk and bored: "…"`, or `@Gus to himself`, `@Gus to the crowd`, `@Gus to someone off screen`.
- Shot lines contain no quotes and none of the verbs say, ask, answer, call or cry out. They state only whose voice starts or stops inside them.
- Play a thought as the character's inner voice, mouth shut, over a shot of them doing something.
- When a named character narrates (the adult Lu telling her own story), it is their voice-over in their stored voice, and if they appear on screen their mouth does not move.
- Narration with no named teller cannot be voiced here: the page gives voices only to the clip's characters (drama_check_plan flags a speaker outside them). Before writing it, ask the user in the chat whose narration it is, the clip's characters as the choices.
- Keep speed ramps and slow motion clear of any dialogue line.
- Nothing in the prompt requests on-screen text: no title card, caption, subtitle, superimposed text, "the words … appear" or "reads: …". Lettering may appear only on a named prop that bears it (a sign, a newspaper, a poster); for text that is read on screen (a note or a screen that "reads" quoted words), the prop's picture must show exactly those words. The page puts no subtitles or captions from the script on the clip.

## 4. Voice consistency

No audio references reach the video model; it voices everyone on its own. Words are the only thing holding a voice steady.

- Every voice comes from the character's stored voice. In each clip the page puts it, exactly, on the speaker's first Audio line; do not write any voice into the prompt box. To alter a voice, edit the character (drama_update_cast_item, voice).
- Begin a voice by giving sex and age (a woman's voice of about 40, a deep alto); when it belongs to a protected person, or to someone with no age, begin with sex alone (a woman's voice, warm, low) and use no age word whatever (no number, "adult", "grown" or "in her twenties"). Leave out pace words.
- When the speaker is not visibly saying the line (off screen, a phone, through a door, a thought, a voice-over), repeat the speaker's sex and age each time (just sex for someone with no age), in the Audio line as well as the shot line that names the voice.

## 5. The clip prompt

Use English, leaving spoken lines exactly as the script has them, one part per line, in the order below. Around your prompt-box text the page places each fixed line exactly. Keep the request to 13,300 characters at most. Cap a shot line at 55 words and the cast line with its geography at 170. A shot line's words are those of its camera and action parts: the shot number, its times and the "·" marks are not counted, and a hyphenated word counts as its parts ("push-in" is two). Do not write `<<<`, `[[` or ids: refer to each cast item as @ plus its name spelled as the series spells it; the page sends the bare name, and the reference lines link every name to its picture.

1. **Sound line**, fixed. When the clip has no line: `STRICT RULE: Absolutely no music, only diegetic sounds; no one speaks.` Written by the page.
2. **Style line**, for live action: the page opens it with the series' film look ("A film still in motion from [the film look].") and the look's words up to the colon; the scene's light follows as a single sentence that carries that film look and keeps the location picture's light and colour: the key source the picture shows, its side and its colour, raking across the faces with a soft fall-off; a light of the other colour against it (dusk at a window, a rim on hair and shoulders), so warm and cool clearly contrast; the air. Repeat that sentence unchanged in all of the scene's clips. You put it on the box's first line, `Light: …`, and the page attaches it; the place's reference line tells the model to keep its light, its wall colour and its colour.
3. **Look line**, fixed, live action only. Written by the page, which follows it with the frame, the length and the hour.
4. **Reference lines**, a line for each attached picture in sequence, followed by the `Continuity:` line (section 6). Written by the page.
5. **Cast line** `In frame only: …`, followed by the geography in side and depth, closing on `Eyelines never at the camera.` It is yours to write; the page appends the last sentence.
6. **Opening state**: who is there in the first frame, a one-word stance for each, and the distances between them. Yours to write, as `Opening: …`.
7. **Speech budgets**, a sentence for each speaker, followed by those who stay silent: `Anna and the guards never speak in this clip.` Written by the page.
8. **Intention sentences**, a sentence for each character who acts, 30 words at most: their want, and the single drive behind what they do after deciding, chosen from excitement, perseverance, inspiration, willpower, grit, zeal, tenacity, persistence, resilience. Name no other emotion. Yours to write.
9. **Pace line**. Do not request stillness, holds or pauses. Yours to write, as `Pace: …`.
10. **Shot lines**: `S1 0.0-2.5s · size, camera, height, movement · action`, with sound events given times. Yours to write.
11. **Audio**: the fixed language line, the script's own language substituted for "English", then `S3 (2.1-4.0s) Boris to Anna, dry and clipped: "..."` for each line, then `No speech in S1, S5.` You supply `Audio:` and a line for each spoken line; the page supplies the language line, every speaker's voice and the shots without speech.
12. **Restrictions**, fixed, at the end. If background people are in the clip, insert before its final line: `- Background people never copy the face or hair of any image reference; each referenced character appears once, as themselves.` Written by the page, including the background line whenever the shots name background people.

**A complete 13 s clip.** Taken from mid-episode: two people, and an object that changes hands.

### The script it plays

```text
INT. PAWNSHOP - DUSK

Iris pushes through the door and slaps a pocket watch on the glass counter.

IRIS
It was my father's. What will you give me?

TEO
Forty. Not a cent more.

Iris slides the watch across to him.

IRIS
Then take it.
```

### The prompt box

```text
Light: the brass lamp over the counter on the left, warm gold, raking across both faces from the front left with a soft fall-off; the last cool blue dusk in the shop window behind the door rims hair and shoulders, so warm and cool clearly contrast; clear air.
In frame only: @Iris and @Teo. The glass counter runs across the middle of the shop, the door far behind it. @Iris on the customer side, screen left, an arm's length from the glass; @Teo on the near side, screen right, his back to the shelves, one step from the glass.
Opening: @Iris mid-stride through the door, the watch in her fist; @Teo turning from the shelves; four steps between them.
@Iris wants the best price for her father's watch; once @Teo names a number she decides to sell on the spot, with grit.
@Teo wants the watch cheap; once it is on the glass he decides to close the deal before she thinks twice, with persistence.
Pace: quick and hard; every shot opens on a move, and the watch changes hands in one motion.
S1 0.0-1.4s · medium wide, cut at the knees, from behind the counter's near end, eye level, slow push-in · @Iris pushes through the door far centre and strides to the glass, the watch swinging from her fist; @Teo near right, his back half to the lens, turns from the shelves.
S2 1.4-4.7s · close, cut at the collarbones, three-quarter from across the counter, eye level, handheld · @Iris slaps the watch onto the glass and leans over it; her voice begins at 1.6s and ends at 4.6s; her look passing right of the lens, level; @Teo a soft shoulder near right; the door far behind her.
S3 4.7-6.8s · close, cut at the collarbones, three-quarter from the customer side, slightly low, handheld · @Teo picks the watch up, thumbs its lid open and clicks it shut; his voice begins at 4.9s and ends at 6.6s; his look passing left of the lens, level; only the shelves behind him.
S4 6.8-8.3s · insert, from above the counter, high, static · @Teo sets the watch down; @Iris's hand comes in from the left and slides it across the glass into his open palm at 7.6s; the counter's brass edge below.
S5 8.3-11.0s · extreme close, brows to lips, profile from the window side, slightly high, slow push-in · @Iris straightens from the counter, her eyes on Teo's closing hand; her voice begins at 9.2s and ends at 10.3s; her look passing right of the lens, low; the dark door soft behind her.
S6 11.0-13.0s · close, cut at the collarbones, from the front, slightly low, slow push-in · @Teo closes his fingers round the watch and draws it under the counter; his eyes rest on her empty hand, passing left of the lens, low; only the shelves behind him.
Audio:
S2 (1.6-4.6s) @Iris to @Teo, clipped and proud: "It was my father's. What will you give me?"
S3 (4.9-6.6s) @Teo to @Iris, dry and bored: "Forty. Not a cent more."
S5 (9.2-10.3s) @Iris to @Teo, low and hard: "Then take it."
```

### The request as sent

The page's request for that prompt box, given a 9:16 series in the cinematic look with the film look "a present-day crime drama: high key and bright, rich warm colour, about a fifth of the frame in soft warm shadow, a warm-gold key from one side, cool blue dusk from the other", Iris's voice "a woman's voice, husky and quick" and Teo's "a man's voice, low and gravelly", and four pictures attached in this sequence: the Pawnshop, Iris, Teo, the Pocket Watch.

```text
STRICT RULE: Absolutely no music, only diegetic sounds.
A film still in motion from a present-day crime drama: high key and bright, rich warm colour, about a fifth of the frame in soft warm shadow, a warm-gold key from one side, cool blue dusk from the other. Realism cinematic, real skin with pores and small marks, natural eyes, people and set lit only by this place's named sources: the brass lamp over the counter on the left, warm gold, raking across both faces from the front left with a soft fall-off; the last cool blue dusk in the shop window behind the door rims hair and shoulders, so warm and cool clearly contrast; clear air.
Framed on the rule of thirds, with a light anamorphic lens character: softly oval out-of-focus highlights in the background, and a fine 35mm film grain.
9:16 vertical, 13 seconds. Dusk.
Image reference 1 (location Pawnshop): the Pawnshop 100% as in the reference: keep its light, its wall colour and its colour.
Image reference 2 (character Iris): Iris, face, hair, body and clothes 100% as in the reference.
Image reference 3 (character Teo): Teo, face, hair, body and clothes 100% as in the reference.
Image reference 4 (prop Pocket Watch): the Pocket Watch 100% as in the reference.
Continuity: Iris is clean and unchanged from the reference, with no stain, mark or damage; Teo is clean and unchanged from the reference, with no stain, mark or damage.

In frame only: Iris and Teo. The glass counter runs across the middle of the shop, the door far behind it. Iris on the customer side, screen left, an arm's length from the glass; Teo on the near side, screen right, his back to the shelves, one step from the glass. Eyelines never at the camera.
Opening: Iris mid-stride through the door, the watch in her fist; Teo turning from the shelves; four steps between them.
Iris speaks aloud 2 times between 1.6s and 10.3s and never again; silent before 1.6s and from 10.3s to the end.
Teo speaks aloud 1 time between 4.9s and 6.6s and never again; silent before 4.9s and from 6.6s to the end.
Iris wants the best price for her father's watch; once Teo names a number she decides to sell on the spot, with grit.
Teo wants the watch cheap; once it is on the glass he decides to close the deal before she thinks twice, with persistence.
Pace: quick and hard; every shot opens on a move, and the watch changes hands in one motion.
S1 0.0-1.4s · medium wide, cut at the knees, from behind the counter's near end, eye level, slow push-in · Iris pushes through the door far centre and strides to the glass, the watch swinging from her fist; Teo near right, his back half to the lens, turns from the shelves.
S2 1.4-4.7s · close, cut at the collarbones, three-quarter from across the counter, eye level, handheld · Iris slaps the watch onto the glass and leans over it; her voice begins at 1.6s and ends at 4.6s; her look passing right of the lens, level; Teo a soft shoulder near right; the door far behind her.
S3 4.7-6.8s · close, cut at the collarbones, three-quarter from the customer side, slightly low, handheld · Teo picks the watch up, thumbs its lid open and clicks it shut; his voice begins at 4.9s and ends at 6.6s; his look passing left of the lens, level; only the shelves behind him.
S4 6.8-8.3s · insert, from above the counter, high, static · Teo sets the watch down; Iris's hand comes in from the left and slides it across the glass into his open palm at 7.6s; the counter's brass edge below.
S5 8.3-11.0s · extreme close, brows to lips, profile from the window side, slightly high, slow push-in · Iris straightens from the counter, her eyes on Teo's closing hand; her voice begins at 9.2s and ends at 10.3s; her look passing right of the lens, low; the dark door soft behind her.
S6 11.0-13.0s · close, cut at the collarbones, from the front, slightly low, slow push-in · Teo closes his fingers round the watch and draws it under the counter; his eyes rest on her empty hand, passing left of the lens, low; only the shelves behind him.
All speech is in English. Only the words inside double quotation marks are ever spoken aloud; every voice direction and every other word of this text stays silent.
S2 (1.6-4.6s) Iris to Teo, a woman's voice, husky and quick, clipped and proud: "It was my father's. What will you give me?"
S3 (4.9-6.6s) Teo to Iris, a man's voice, low and gravelly, dry and bored: "Forty. Not a cent more."
S5 (9.2-10.3s) Iris to Teo, low and hard: "Then take it."
No speech in S1, S4, S6.

Restrictions:
- No music of any kind: no score, no soundtrack, no background music, no melody, no drone, no pad, no sting, no swell.
- No added sound effects: no whoosh, no boom, no impact hit, no riser.
- Only diegetic sound: the characters' voices and the natural sounds of this place.
- No words but the quoted lines, each only inside its own Audio window; outside them no one on screen speaks, whispers or mouths a word.
- Every shot stays in the place shown in image reference 1; no other locations.
- No subtitles, no captions, no on-screen text, no watermark.
- A prop's image reference shows the object only: it appears inside the scene, held or resting where the shot says, never on the plain background of its image.
- Avoid: a CGI render look, plastic or waxy skin, airbrushed skin, video-game CG, over-sharpened HDR, lens flare, glow spilling around lights, highlights blown white, an overall hazy grey image, an overall teal or green cast.
```

## 6. Reference lines

From the clip's pictures and its lasting states (drama_add_state), the page produces the reference lines and the `Continuity:` line: which person bears which state, with all others clean and unchanged. Keep them out of the prompt box. Correct a wrong state with drama_update_state, and the page rewrites the line.

- Do not put "the" before a possessive name or one that already begins with The or A: "Lena's apartment 100% as in the reference".
- Each line is labelled `Image reference N (kind Name)`: kind is location, character or prop, and N is its place in the attachment order. After it come the name and "100% as in the reference", plus a lasting state if one applies.
- Anything a picture cannot carry belongs in the shot lines, the cast line and the opening state, not in a reference line: an item held or worn, which person holds a prop and starting in which shot, and how tall someone stands beside the rest.
- Do not restate anything the picture already shows: face, hair, build, skin, clothes, colours, furniture, a prop's look. Describe it twice and the model draws a second version.
- Give a prop its full phrase the first time, then use the identical one or two words for it in each clip, always naming who has it. If a clip shows a prop carrying a lasting state, that prop is among the clip's pictures; only its holder may pass it on, remove it or put it on someone (a beat with a different hand is restaged, and the user hears about it).

## 7. Risky patterns

Before anything is sent, check each line for these.

- **Late contact.** A hit, a grab, a throw, a catch, a fall or a lift inside a shot shorter than about 2 s, or in the final 2 s of a clip following a long speech, or a run, an impact and a fall crammed into one short shot. Fix: give it a shot of its own, 1.5 s or longer, placed earlier, with before, contact and after; state where every hand is and where each person's feet are planted.
- **Hidden holder.** A hold, lift or choke where the one holding is off frame or hidden behind the one held. Fix: get both bodies in frame; state whose hand grips, where it grips, and its effect on the body.
- **Impossible eyeline.** The one being looked at stands behind the face or on the side of the lens; a frontal close whose eyes go "just left of the lens". Fix: angle the face three-quarter; place the listener off frame on the side the eyes travel to.
- **Crowded short shot.** Multiple actions, or a speed ramp together with actions, inside roughly 2 s. Fix: keep two actions at most and shift the others into the following shot. No slow motion in a shot shorter than 1.2 s.
- **State change with no beat.** A costume, a prop, a wound or a body state is different without any shot showing the moment. Fix: give the change a shot; every shot after it carries it.
- **Undescribed prop.** The action relies on a prop that is never described. Fix: add its picture to the clip (drama_set_clip_cast), or give it its full phrase once.
- **Reference conflict.** A state the picture is unable to show set next to "100% as in the reference", or a shot at odds with a reference line. Fix: save the state with drama_add_state so it lands in the reference line, or rewrite the shot.
- **Frozen shot.** A held pose, a static camera, no movement anywhere. Fix: let the eyes or hands settle on something named, or have the camera push in slowly. Never "holds still".

## 8. Continuing a scene into a second clip

Each clip here is generated on its own: none extends the video of another, and none starts from a start frame or an end frame. When a scene carries over into the next clip, section 1's seam rule applies: that clip opens with matching people, held props, sides, postures and body state, worded identically; its opening shot has a different subject from the prior clip's closing shot and is at least two size steps away.

## 9. Model params

These are the page's to set, not yours.

- Each clip is produced in the series' frame (or its own), lasting its seconds, a whole number between 4 and 30, with sound on.
- At the resolution the series uses (drama_set_series_settings). There is no bitrate option.
- Draft: at 480p every take is a draft, made with the model's draft switch on.
- Final: drama_finish_clips sends the draft's own request again with three changes only: draft off, the draft's take named as the source, and 1080p. Nothing else (prompt, length, frame, references) changes, so the final keeps the draft's performance. A draft can be finished only before it expires.
- Up to 30 image references, ordered as the clip orders them: the location, the characters, the props. A character's reference is always a sheet, never only a face.

## 10. Check before sending

Once every prompt is written and saved, run drama_check_plan on the episode; drama_create_clip and drama_update_clip already reply with its findings for the clip in question. It refuses:

- a spoken line from the clip's script lines that no Audio line carries, or carries only in part; a quote that does not match its script lines word for word; a line in quotes twice; quotation marks anywhere outside the Audio block;
- a window longer than the line's words / 3 + 0.5 s, or a pace above 3.5 words a second; overlapping lines; an Audio line lacking a manner, or with a manner that repeats a word of its line, changes, chains, pauses, or is flat or level; an Audio line naming no shot, or beginning outside its shot; anything in the Audio block that is not an Audio line;
- a mouth occupied (eating, drinking, a hand over it) during its speaker's window;
- seconds that are fractional or outside 4 to 30; a clip running beyond its last line's end + 2 s, rounded up (3 to 4 s for an episode's last clip), or falling short of it;
- shots that leave a gap or do not start at 0, or whose numbers are out of sequence; more shots than the clip permits; a shot shorter than 0.25 s or longer than 4 s; a shot longer than 2.5 s with a still camera and no line; under half of the shots between 1 and 2.5 s;
- a shot that does not begin with a size; back-to-back shots of the same person only one size step apart; over 5 s with no close or extreme close, cuts included; more than one insert of a hand or an object (two only when one says "the script's beat"), and never three; over one in five shots of a person with a still camera;
- a shot line lacking an action, or one requesting stillness, naming a feeling or a breath, using a speech verb, or locating nobody by side or depth while saying nothing of what is behind the subject;
- a missing `In frame only:`, `Opening:` or `Pace:` line, a missing intention sentence, a pace requesting stillness;
- a clip set in two places; over 30 image references; script lines belonging to no clip, or to two.

It flags what could be intended: a prompt lacking a `Light:` line, two clips of the same scene whose light sentences differ, two short clips that would fit as one, over 6 s without a line, an intention above 30 words, a shot line above 55 words, a face shot silent on where the eyes pass the lens, a shot silent on whose voice begins, a speaker outside the clip's characters, a character lacking a voice.

Correct each problem it lists using drama_update_clip, then rerun it; drama_generate_clips will not take a clip with a problem left. The request is built by the page from the prompt box, and never from a prompt written elsewhere.

## 11. Takes that can't be used, and remakes

- The series page's cut check compares each take with its request: duration to within half a second, width to height to within 2% of the frame shape (9:16 is 0.5625, 16:9 is 1.778, and 1:1 is 1), and sound. A take that does not match is never used: drop it and tell the user.
- Takes are reviewed on the series page: give the user the episode's link at the end when the series is set to be edited then, and otherwise only at the user's request. Drop a take that came back wrong; you may offer a remake, as a choice in the chat, but never start one on your own. A clip is remade only when the user asks for it (drama_generate_clips with redo), as often as they like; the previous take stays.
- A blocked clip: do not rephrase it to sneak the same content through. If the user asks, restage the moment: suggest it, cut away before it happens, or show it on a face. Leave every spoken line, timing, picture, name and age as it was.
- As the user views the episode, ask them to look out for words that are wrong, repeated or extra; a missing beat (a line or action that never shows up); a broken body (an added limb, a person floating, a face that changes), and to say which clips. For every clip they point to, fix the risky pattern that caused the fault, quote it and offer a remake as a choice in the chat; remake it once they agree (drama_generate_clips with redo).

## Live action

Words specific to the live-action look. Wherever these conflict with sections 1 to 11 (shot lengths, pauses between lines, a locked-off camera), sections 1 to 11 win, and drama_check_plan enforces them.

### Video words

Every clip gets the look's words from the page; they state what it wants from the picture, so shape your light and shots to fit them and never copy them in:

"Filmed the way a feature is: eye-level close shots on a shallow depth of field, the speaker's face in focus and the room soft
behind; faces ready for the camera, with real skin beneath everyday makeup; each face lit in full and readable, the light soft
and bright and coming from the scene's own source, with open shadows and a catchlight in the eyes; colour stays natural, with
warm skin and clean whites; a single turns the face three-quarter and sends the eyes past one side of the lens; the camera is
locked off or pushes in slowly and travels only with a person who walks; the acting is small and real, eyes on one another.
Voices are clean, close and quiet above the sound of the room; the place makes its sounds as they occur. No music, no score.
No subtitles and no text on screen."

### Acting

- **Small:** a look that lingers, an unhurried blink, an intake of air before speaking, pressed lips, eyes dropping and coming
  back up, the head tipped a little, a smile kept to the mouth.
- **Eyeline:** toward the scene partner, just off the lens. In a single, angle the face three-quarter to the partner's side with
  the eyes passing that side of the lens: when this was left out, closes came out centred and facing square on.
- **The listener acts too:** while the other person talks, the listener's face has a shot of its own.
- **Busy hands:** during talk, hands keep working with props that belong to the scene.
- **Pauses:** lines come soft and conversational, separated by 1 to 3 seconds of silence that the beat timing spells out.
- **Faces:** camera-ready, written into the appearance and wardrobe facts of each human so that the sheet shows it: hair done for the role,
  tidy brows, everyday makeup, clothes that are well cut and fit. Next to the references' polished casts, ours looked
  plain.
- **Age reads true:** wrinkles, grey hair, a neck and hands that match the years; older characters look good for their age and
  are never smoothed into looking younger.

### Motion and physics

Weight and grip that feel real: liquid sloshes and comes to rest, fabric picks up the light as a body turns, hair and coats trail the head
and the step, fingers truly wrap what they hold.

### Light and camera

- **Coverage:**
  - Start every scene on a wide or medium-wide revealing how deep the room goes and where everyone stands, then cut closer.
  - Cover dialogue in singles: over the listener's shoulder (the blurred shoulder and back of their head along one side
    edge), or clean, with only the speaker, face angled three-quarter to the listener's side. In vertical framing, head and
    shoulders of the speaker fill the top two-thirds. Switch to the reverse on the next line.
  - Film two people walking and talking from in front, framed from the knees up, the camera backing away ahead of them at their speed.
- **Rhythm:** each line or reaction gets a fresh shot of 3 to 5 seconds, written as "Cut to …" beats; let a walk-and-talk or a
  two-shot last 6 to 10 seconds. The references' median shot length is 2.7 to 4.8 seconds, more than the 2 to 4 we cut to.
- **Camera:** on close shots, locked off or pushing in slowly; around a character at work, an unhurried sideways arc; never
  shaky, never quick.
- **Light:** gentle, bright and kind to faces, coming from sources in the scene: each face lit fully and easy to read, shadows
  kept open. In one test the light was written as a low sun cutting across the room, the face's far side shadowed and the
  colour subdued; all three runs came back low-key, faces half in darkness and colour dull, next to bright, flattering references.
  - By day: warm, creamy window light, faces bright on the window side, and the room around them kept light. Save a low,
    raking sun for a golden-hour beat.
  - At dusk: cool blue sky ahead, warm candles or a lit doorway at the back, faces warmly lit and easy to read.
  - At night indoors: a ceiling fixture and table lamps wash the room in soft, warm light, faces legible, windows
    blue-black.
  - At night outdoors: downlights under a canopy or porch, with the warm, lit interior at the back.
  - Under shop or office fluorescents: keep skin warm and whites neutral (in that light ours went teal-green).
  - Faces shaped gently: bright on the key side, one step darker yet readable on the far side, with catchlights. Natural
    colour, warm skin, rich accent colours, one or two, in the clothes; never muted or desaturated.

### Pitfalls

- **Faces into the lens:** a plainly written dialogue close ("close shot of the speaker") is rendered frontal and centred,
  looking straight down the lens. Put every dialogue close over the listener's shoulder, or make it a clean single, the face
  angled three-quarter toward <the listener's side> with the eyes going past the lens on that side.
- **Flat face light:** in a night clip with a lamp in the room, both faces came out evenly lit from the front, grey-teal with little contrast.
