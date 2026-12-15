# Reference pictures

Open this guide once the plan has its approval, and before any character, location or prop is described (the scenes have already added each by name).

Each picture's facts go in through the tool inputs (drama_create_character, drama_add_look, drama_create_location, drama_create_prop, and drama_update_cast_item or drama_update_look for later changes); from those facts the page composes every sentence of each picture, and drama_generate_pictures produces them in one go: a person as a face and each look's outfit, made together, then each look's sheet (section 3). If a call omits something a picture requires, it is refused with a note of the gap: supply it and send the call again. Every picture also appears to the user on the series page. For the finer points of hair, costume and the parts, see the costume guide (`references/costume.md`); for places and their light, see the places guide (`references/places.md`).

## Rules for every prompt

- Describe appearance only. Drop all names of people, places and companies, plus any name that doubles as a famous title or brand ("Mean Girl" becomes "Tall Girl").
- Phrase everything positively: whatever noun the image model reads, it draws, and it skips over "no", "not" and "without". The sole exceptions are the page's fixed endings (its Avoid line and its closing line).
- Give facts, not prose. A fact never holds headings, lists, model settings, `@` tags, `<<<` or `[[`.
- Carry over each fact the script gives. Where the script says nothing, pick a plain option.
- An age is only ever the number stated by the script or the user, set in age, age_source and age_quote at once. Without a stated age, a person has none: do not assign a number, and do not show them as 18. Keep teen, child and adult words out of every person's facts; the page takes age from the age field alone. Do not make a stated age older: describe the person the way the script does.
- A protected character (no stated age, or a stated age under 18) gets the basic level: dressed plainly and completely, with no word that is revealing, romantic or adult-body (sexy, seductive, curvy, cleavage, lingerie, glamour, damp with sweat) anywhere in their facts, even if an older version of the same person carries those words. The page holds to this: it refuses a call that has a youth or revealing word and says what to change. Mark student on anyone who attends school or appears in a school setting, whatever their age: the page shows them plainly as well.
- With a protected character, the page sets the LOOK to "a natural, everyday look and a calm, open expression", drops the ADJECTIVE, and makes every neckline plainly covering. Plain words do not erase the script's build: a build, body type or feature that the script gives a protected person (chubby, skinny, tall, small, stocky, round-faced, glasses) counts as not revealing and remains in their facts, stated firmly and visibly in plain terms (build: "noticeably chubby"; marks: "round cheeks, round glasses").
- Nudity is out. So are real people, protected intellectual property and brand logos.
- Whenever a protected person, a creature or a humanoid appears in a picture, everyone in it gets plain everyday styling and neutral framing: leave out every sultry, glamorous, low-cut, form-fitting, seductive or sexy wording.

## 1. Cast read

Settle on a single profile and a single role per character. Repeat them exactly each time.

- Origin, by priority: what the script states; then the story's place, period and family (relatives by blood have the same one: when the script states none, pick one and give it to each of them); then a name, only if it plainly belongs to one culture; otherwise the people native to the setting. Do not guess origin from just a name, a role, hair, build or clothes.
- In a mixed present-day setting, the lead belongs to the majority; roughly one in three of the rest comes from another group that is common there, distributed over the story's sides.
- Origin does not decide skin, eyes or hair. State a single plain skin tone and a specific hair colour ("dark" becomes "dark brown").
- Age: put the number stated by the script or the user in age; if none is stated, omit age and describe the person in their facts using the script's wording, not a number. Add marks only if the script supplies them.

Role: pick exactly one and give it as part (role holds the few words saying what they are in the story). It decides the facial expression (section 3), the clothing tone (section 4) and whether the person is pictured as a lead. The first five are for the story's leads only, the hero's side and the opponent's; a supporting person, however long on screen, takes `witness`, `ally` or `functional`.

- `underdog`: scorned by others, conceals a power, reverses the situation.
- `protector`: strength visible from the outset, shields the lead.
- `pure_heart`: kindness is the strength, nothing held in reserve.
- `oppressor`: does harm openly, with power on show.
- `impostor`: the harm relies on a false front.
- `witness`: responds to where the lead stands. `ally`: sides with the lead.
- `functional`: there for a task alone, or a wrongdoer for a single moment.

drama_create_character call:

```json
{
  "name": "Mara",
  "role": "night-shift nurse who hides a surgeon's training",
  "age": 24,
  "age_source": "script",
  "age_quote": "MARA (24)",
  "part": "underdog",
  "voice": "woman, 24, soft low alto, light Californian accent, quiet and even",
  "profile": {
    "sex": "woman",
    "origin": "Korean American",
    "skin": "fair",
    "eyes": "dark brown",
    "hair_colour": "black",
    "hair_length": "long",
    "hair_texture": "straight",
    "hair_styling": "a low ponytail",
    "build": "slim"
  },
  "wardrobe": {
    "pieces": [
      {
        "piece": "work shirt",
        "fit": "close-fitting",
        "colour": "faded slate blue",
        "material": "matte cotton",
        "details": ["a pointed collar", "two buttoned chest pockets"],
        "worn": "sleeves rolled to the elbow",
        "wear": "softened at the cuffs"
      },
      {
        "piece": "trousers",
        "fit": "straight, regular-fit",
        "colour": "washed black",
        "material": "cotton twill",
        "details": ["a flat front", "pressed creases"],
        "wear": "faded at the knees"
      },
      {
        "piece": "sneakers",
        "fit": "low-top",
        "colour": "white",
        "material": "canvas",
        "details": ["white rubber soles", "flat white laces"],
        "wear": "scuffed at the toes"
      }
    ],
    "palette": "A faded palette of slate blue, washed black and white.",
    "materials": "cotton, cotton twill and canvas",
    "about": "Contemporary, plain and hard-wearing, made for long night shifts on a city hospital ward.",
    "front": "the shirt's two pockets and rolled sleeves, the flat front of the trousers",
    "back": "the shirt's back yoke, the low ponytail falling between the shoulder blades",
    "neck": "the open pointed collar of the shirt"
  }
}
```

`wardrobe` is the first look's outfit: `pieces` its garments from top to bottom, with the footwear; `about` one sentence on the clothes as a whole (the era, two or three plain words, what they are made for), which opens the outfit picture. Every further look brings a wardrobe of its own (section 5). `voice` is the voice card (sex, age, timbre, accent, manner; when the person is protected or has no age, leave out any age word: "a woman's voice, warm, low"), repeated exactly in each clip. Anyone who talks or does something on screen gets a picture. A walk-on with no line and no action of their own (a waiter putting down a glass, a guard by a door) gets `no_picture`: the page makes no picture for them, and each clip names them with the same short wording ("a grey-haired waiter in a white jacket"). Every picture the page makes stays stored with its item; the same holds for a location's or prop's picture.

## 2. Line-up check

Run it against the profiles before any generation. Anyone appearing in the same scene has to be told apart instantly in a medium shot at the film's frame.

- Two people count as look-alikes if they seem to share sex and age band and give the same general impression of face shape, skin tone, hair colour, cut and styling, leaving only their clothes to separate them.
- A pair is distinct when origin, skin tone, hair colour, hair texture or cut differs, or when their ages are clearly apart.
- Adjust whichever person's profile gives the sharpest contrast. Alter one visible trait the script does not fix: haircut or styling, hair texture, facial hair, brows. Leave origin, skin tone and age untouched.

## 3. The character chain

1. Face: one front-view close-up, upright 3:4, written from the profile alone. No references, unless the person is built from the user's photo (below).
2. Outfit flat-lay: one per look, upright 3:4, written from that look's wardrobe. No person, and no references unless the user gave a picture of the clothes.
3. Sheet: one per look, wide 16:9, sent with the face first and the look's outfit second, as references.

drama_generate_pictures makes the faces and outfits in one call and one cost card: every face and every look's outfit start together, with the places and props. Each look's sheet comes after, as a cost card of its own: once its face and its outfit have both landed, call drama_generate_pictures again, and it answers with the sheets' cost to approve. Only a sheet waits, for its own face and outfit; the looks of one person never wait for each other. A face that fails leaves its looks' sheets unmade and keeps their outfits. Only the sheet goes with a clip.

When a person is built from the user's photo, that photo is the single reference for the face: the page says it is the user's own picture of this character's face, keeps that identity, and puts none of their features into words.

### Face prompt

Only the bracketed slots get filled; every other word, comma and full stop is the page's.

> front-view shot, face close up of [a / an] [ADJECTIVE] [AGE] years old [ORIGIN] [woman / man / person], with [FACE], [IDENTITY DETAILS, ]natural skin texture, and [HAIR]. [PRONOUN] [has/have] [LOOK], wearing a simple neckline outfit. A tight close-up that the face fills: the whole head and hair inside the frame with a little space above, the frame's bottom edge at the collarbones, seamless bright white studio backdrop, soft even light on both sides of [POSSESSIVE] face, neutral colour, true-to-life realism, gaze locked on the lens. [The look's picture words.]

- ADJECTIVE: "stunningly beautiful" (woman), "strikingly handsome" (man), "stunningly attractive" (person). A protected person gets none. (the page sets it from the sex and the age)
- AGE: the number stated by the script or the user, and only that; a protected person gets no age word, and the page never puts one in to stand for a missing age. `age`, `age_source`, `age_quote`. ORIGIN: the profile's own wording, never the word "ethnicity"; with none, the sentence runs straight on to "woman", "man" or "person". `profile.origin`
- FACE: "model facial features". Heavy build: "a full, round face with soft cheeks and a soft jawline, attractive features". Gaunt build: "a lean, angular face with hollow cheeks, attractive features". A protected person: "natural facial features", with a face shape but no "attractive features". (the page sets it from the build)
- IDENTITY DETAILS, each closed by a comma, and only what the profile gives: "fair skin, ", "hazel eyes, ", "clean-shaven face, ", then facial marks. Glasses the script puts on the face are marks; glasses that come on and off are a prop. `profile.skin`, `profile.eyes`, `profile.facial_hair`, `profile.marks`
- HAIR, the base cut: "[length], [texture] [colour] hair worn loose and swept back from the face", or "short, [texture] [colour] hair worn naturally and brushed back from the face"; hair worn braided, tied or pinned keeps its cut and adds how it is worn ("long, straight black hair worn in a low ponytail"). `profile.hair_length`, `profile.hair_texture`, `profile.hair_colour`, `profile.hair_styling`
- LOOK, by part and sex, word for word: (the page sets it from `part` and `profile.sex`)
  - `underdog`, `pure_heart`, woman: "a sweet, wholesome, radiant beauty and a tender, open-hearted, serene expression with lips gently closed". Man: "a modest, unassuming natural handsomeness and a quiet, determined expression with a hint of hidden strength in his eyes".
  - `protector`, man: "a lean, chiseled male model face with deep-set almond eyes under thick, straight, low-set brows, sharp high cheekbones, hollow cheeks, full lips and a strong, angular jawline, and an intense, unflinching, self-assured stare". When the build has already set the face's shape, the line for every other case.
  - `oppressor`, man: "a dominant, imposing glamour and a cold, steely, self-assured expression".
  - `impostor`, woman: "a dazzling, flawless glamour and a gentle, angelic, self-assured expression".
  - `witness`, `functional`, man: "a realistic, unpolished, everyday look true to his place in life and a natural, neutral expression".
  - Every other case: "a glamorous appearance and a natural, self-assured expression".
  - A protected person, whatever the part: "a natural, everyday look and a calm, open expression", and a plain crew-neck top with the shoulders covered in place of the simple neckline.
- A LEAD (the page decides it from `part`, `profile.sex` and the age): an adult woman or man with a stated age of 18 or over, not a student, not from an uploaded photo, whose part is `underdog`, `pure_heart` or `protector` ("the lead actress" / "the lead actor of a glossy television drama") or `oppressor` or `impostor` ("the rival lead of a glossy television drama"). The face then names that after the noun, adds camera-ready makeup (a man: camera-ready grooming) before the hair, and closes the hair with "glossy, with a finished salon style"; the sheet adds "Glossy television drama styling for [the lead]: camera-ready hair and makeup, polished and flattering." A protected person never gets these words.
- No word that starts with "portrait" or "photo" goes into a face: the page keeps them out, so keep them out of the facts too.
- The face carries no outfit of the story: whatever the person wears in a look comes from that look's outfit.

### Outfit flat-lay prompt

> A top-down flat-lay photograph of one complete [women's / men's ]outfit[ for a BUILD woman / man], laid out as a single dressed figure on a plain light stone-grey linen background, in a vertical 3:4 frame, like a wardrobe department continuity photograph. The outfit is [COUNT], each appearing once. The garments are laid flat and empty, layered into one standing silhouette in the centre of the frame from collar to footwear, the whole outfit inside the frame at full length with even empty space around it. [ABOUT] [GARMENTS] [PALETTE] Soft, even, neutral daylight from directly above, neutral white balance, gentle natural shadows under each item, true-to-life colour and texture: [TEXTURES], with plain inner collars, linings and insoles. Clean, crisp, high-resolution photograph.

- BUILD: the size words for the profile's build ("slim", "heavy-set", "muscular, broad-shouldered"); a protected person gets none. `profile.build`
- COUNT: the pieces by number and name, footwear last: "three pieces: a shirt, trousers and one pair of sneakers". (the page counts `wardrobe.pieces`)
- ABOUT: one sentence on the clothes as a whole: "Contemporary, plain and hard-wearing, made for long night shifts on a city hospital ward." `wardrobe.about`
- GARMENTS, top to bottom, in the page's fixed phrases: the top laid flat with its sleeves slightly spread (inside an open outer layer when there is one), the bottom below it at full length with soft natural folds, the footwear at the bottom side by side and touching, toes pointing down, then what is worn with them where it is worn. `wardrobe.pieces`
- Each piece: its fit, colour, material and its two or three details, in the wardrobe's own words.
- PALETTE: the palette sentence. TEXTURES: a short phrase for each material ("the grain of the leather"). `wardrobe.palette`, `wardrobe.materials`
- The flat-lay takes nothing from the person beyond the cut a build needs. Every piece is clean and dry.
- Phones, keys, glasses, masks and weapons stay out: they are props (section 7), or the sheet carries them.

### Sheet prompt

The references are named only as "the first attached reference image" (the face) and "the second attached reference image" (the outfit). The face picture gives the face, the outfit picture the clothes, and the facts give the age, the build, the hair styling and the pose. The page never puts the face into words: written features pull in somebody else.

> The first attached reference image is the single source of truth for this [woman's / man's / person's] face: the same facial structure, brows, eyes, nose, lips and skin tone, a full likeness match to the first attached reference image. The second attached reference image is the single source of truth for [her / his / their] clothes: the same garments, footwear and accessories as in the second attached reference image, with their cut, construction, materials and hardware, now worn on [her / his / their] body. With this exact [woman / man / person] in this exact outfit, create a horizontal three-panel photographic character appearance sheet on a plain neutral light-grey studio backdrop with thin white vertical separators, lit from the front by soft, even, diffused studio light, the same in all three panels and equal on both sides of the face and body: [the look's finish]. [Age and build.] [The hair sentence.] [She / He / They] wears [the outfit, garment by garment]. Every material reads as real [materials] with visible stitching and the wear each piece shows where it is worn. [The palette sentence.] [She / He / They] [stands / stand] straight in a relaxed, neutral pose with natural adult proportions, the waist at the middle of the figure, arms loose at the sides; every hand is empty and relaxed. Left panel: the front of the outfit from the neck down to the footwear, natural proportions, the head above the crop, showing [the front]. Centre panel: the rear of the outfit from the neck down to the footwear, the head above the crop, showing [the back] and the hair that falls below the neck. Right panel: one large head-and-shoulders view with the whole head and hair inside the frame and clear space above it, the same face as the first attached reference image, [the hair as styled][, what shows at the neck and shoulders], calm and neutral, eyes to the camera. Exactly one visible face across the sheet, in the right panel only. The garments, materials, colours, hardware and footwear stay identical across all three views. The person is always fully clothed in this wardrobe, underwear covered; where the wardrobe leaves a neckline open, it plainly covers. The sheet shows only this person and their wardrobe on the plain backdrop. Avoid: [the look's list]. No text, no captions, no watermark, no logo.

- The look's finish: the Cinematic look's own words follow the colon; any other look puts in its own. (the page sets it from the series' look)
- Age and build, adult (a stated age of 18 or more): "She is a 24-year-old woman", then "a [build] figure with natural, unemphasised proportions" (a man: "a [build] build with natural proportions"). `age`, `profile.build`
- Age and build, neutral (a protected person: no stated age, or under 18): no age word, no adult or child word, and never "teenage", "small", "slight" or "child-like" unless the script says so; "This person has a [the script's build, in plain words] figure with natural, unemphasised proportions.", and the pose says "natural proportions" without "adult". `profile.build`
- Hair: "[Her / His / Their] hair keeps the same [colour] colour and [length] length as in the first attached reference image, now styled [the styling, in full]." With no styling the sentence is left out and the right panel shows "the hair as it falls". `profile.hair_styling`
- Each garment, in this order: fit, COLOUR in capitals, material and surface, the piece, construction, how it is worn, where its wear shows: "a close-fitting CHARCOAL heavy wool tunic with a woven band at the neck and a plain round collar, darkened at the cuffs", from `{"piece": "tunic", "fit": "close-fitting", "colour": "charcoal", "material": "heavy wool", "details": ["a woven band at the neck", "a plain round collar"], "wear": "darkened at the cuffs"}`. The page capitalises the colour and joins the pieces with semicolons. The words match the outfit picture: both come from the same look's wardrobe. `wardrobe.pieces`
- Fit is natural and regular: never baggy, loose, oversized, wide or flared. `fit`
- Fabrics are matte: "matte silk crepe", never plain "silk". Only metal and polished shoes shine. `material`, `wardrobe.materials`
- Colours are muted: no neon, bright, vivid, electric, hot or royal before a colour. One palette sentence closes the outfit: "The outfit sits in deep, rich tones of burgundy and black." `colour`, `wardrobe.palette`
- The panels: the front, the back, and what shows at the neck and shoulders, each restating the fit, the textures and the wear. `wardrobe.front`, `wardrobe.back`, `wardrobe.neck`
- Scene states stay off the sheet and the outfit: blood, wounds, mud, rain. The person stands clean and unhurt; the states go on the clips that show them, with drama_add_state.
- Glasses, masks and hand-held things stay off the sheet. They are props (section 7).

### The figure

All people are fully clothed, in a natural fit. The series' setting (drama_set_series_settings, figure) holds the figure level; it stays basic unless the user, in their own words, asks for more, and then you pass user_words. Do not raise it on your own or propose it. The page uses it only for an adult with a stated age who is not a student and not built from the user's photo, and it never reveals more of a body than the wardrobe shows: if a level conflicts with a garment's coverage, the garment decides.

## 4. Role tones for clothes

Protagonists and antagonists always get different tones.

- `pure_heart`, soft: ivory, powder blue, blush, sage, oatmeal.
- `underdog`, faded: grey, faded slate blue, washed olive, washed black.
- `protector`, deep: burgundy, deep navy, charcoal, forest green, camel.
- `oppressor`, bold: black against oxblood, wine, dark emerald or old gold.
- `impostor`, pristine: pure white, ivory, champagne, pale blush, pearl grey.
- `ally`, warm: terracotta, chambray blue, olive, mustard.
- `witness`, `functional`, quiet: the job's own colours; otherwise grey, navy, beige, black.

## 5. A second outfit for the same character

Make it with drama_add_look, giving the look its own wardrobe in full, the same facts as the first look's: `{"cast": "<character>", "name": "Wedding dress", "description": "<what differs, in a sentence>", "wardrobe": {...}}`. drama_set_episode_look puts it on for an episode; drama_set_clip_look puts it on for a single clip, only once its sheet is done. drama_generate_pictures makes the look's flat-lay, then its sheet, and the clip sends that look's sheet; a clip that wears it is refused while the sheet is missing. A costume is always a look, never an drama_add_state entry.

- Make the new flat-lay from the look's own wardrobe. The face stays the one face.
- The new sheet is sent with the same two references in the same order: the face, then this look's flat-lay. No other look's sheet goes with it, so no look waits on another, and remaking one changes no other.
- Order of precedence, highest first: (1) the look's wardrobe and description, exactly what they name; (2) its flat-lay for every garment; (3) the face picture for who the person is, and the profile for the build, the height and the hair styling; (4) the part, only for the tone of the colours.

## 6. Locations

drama_create_location call:

```json
{
  "name": "Restaurant kitchen",
  "place": {
    "kind": "a narrow present-day restaurant kitchen",
    "walls": "deep terracotta tile to shoulder height, cream plaster above",
    "width": 9,
    "depth": 6,
    "things": [
      {"at": "far", "what": "walk-in fridge door", "material": "brushed steel", "colour": "grey", "where": "in the middle of the far wall"},
      {"at": "left", "what": "cooking line of six burners under a hood", "material": "stainless steel", "colour": "grey", "where": "the whole length of the left wall, facing into the room"},
      {"at": "right", "what": "prep counters", "material": "stainless steel", "colour": "grey", "where": "from the near end to halfway"},
      {"at": "near", "what": "shelves of plain unbranded tins", "material": "white-painted metal", "colour": "white", "where": "beside the swing door"},
      {"at": "door", "what": "swing door, the main way in", "material": "painted wood with a round window", "colour": "white", "where": "at the near end, on the right"}
    ],
    "floor": "red quarry tile",
    "camera": "at the near left corner of the open floor, looking diagonally toward the far end",
    "lights": [
      {"source": "the strip lamp under the hood of the cooking line", "where": "over the burners, pointing down onto the steel, its light dropping off fast toward the counters", "colour": "warm amber"},
      {"source": "the round window of the swing door", "where": "at the near end, from the lit corridor beyond, falling on the tile in front of it", "colour": "cold blue-white"}
    ],
    "off": ["the ceiling panels over the counters"],
    "brightest": "the steel of the cooking line under the hood lamp",
    "darkest": "the corner beside the walk-in fridge",
    "hour": "night",
    "kept": "kept by a busy head chef, scrubbed clean at the end of each shift",
    "worn": "the tile worn smooth in front of the burners",
    "odd": "one old copper pan hung on a hook among the steel ones"
  }
}
```

`walls` gives the walls' finish and one strong colour of their own; `lights` lists the sources switched on, the key first and then the accent of the other colour temperature, each with its colour; `off` lists the place's own lights that are switched off; `things` lists the landmarks at every end and side, each with its material and colour. The page produces the picture at 16:9, without references.

- A single wide overall view of the place, empty: how it is laid out and its open floor.
- Leave the midground floor clear and walkable. That is where people get placed afterwards.
- Show a small or narrow room at roughly double its width and one and a half times its depth. Give its width and depth in metres.
- Use the script's hour. If it gives none, show the place in daytime.
- All doors are shut, except one the first scene needs open throughout (`open`).
- A single film look covers the entire film, built from light and set rather than a filter: drama_set_series_settings, film_look, one time, ahead of the first place's picture. It opens every place's picture and every clip, so write it as the film it is, chosen by the script's genre: the genre's film, then its look as light: how bright the frame is, what share of it lies in shadow, the key with its side and its colour, and a light of the other colour against it. Romance, family, office and revenge romance: high key and bright, about a fifth in soft shadow ("a present-day romance and revenge drama: high key and bright, rich warm colour, only about a fifth of the frame in soft warm shadow, a warm-gold key from one side, cool blue dusk from the other, so warm and cool clearly contrast"). Thriller: hard light, roughly two fifths of the frame in shadow ("a mystery thriller, a dark frame, about two fifths in cold shadow, the key a warm amber practical lamp, the accent a thin line of cold blue-green night light"). Dark fantasy: cold shadow over roughly half the frame. Horror: cold and dim. A revenge story in a romance stays bright: never light it as a thriller.
- State each source in `lights`, the key first, with its position and its colour; the place's own lights that are off go in `off`. A lamp visible in frame is an object casting a small dim pool.

The page composes the prompt as English prose in plain paragraphs, split into five parts:

1. "A film still from [the film look]." (a film look that does not open with "a" or "the" follows "A film still." as its own sentence), then the series look's picture words and its film stock (Cinematic: "Cinematic live action and motivated lighting.").
2. The place: "The place: [kind], about [width] metres wide and [depth] metres deep." Then "The walls: [walls]."; next `kept`; each thing at the far end, down the left side, down the right side and at the near end, behind the camera, every one with its colour, material and position; each door; "The open floor in the midground: [floor], clear and walkable"; and finally `worn` and `odd`.
3. The camera: "The camera stands [camera], level at standing eye height, a 32 to 35mm lens: a wide establishing view of the whole place."
4. The light: "It is [hour]."; "The key light: [the first of lights, with its colour]."; "The accent: [the others]."; "Switched off and dark: [off]."; "The light lands brightest on [brightest]."; "The film's shadow lies deepest at [darkest]."
5. It closes with exactly "No people, figures, silhouettes or animals anywhere, in windows and reflections too; the place stands empty."

### State variant

Each state of a place is one of its looks (drama_add_look, with a description stating precisely what is different). The page builds it with the chosen location picture as its single reference.

- Its wording: "This is the same place as in the first reference image: keep its layout, its furniture and its materials exactly.", followed by "Changed only in this way: [the look's description]".
- State variant: alter nothing beyond what the state alters.
- It finishes with "Everything not mentioned stays as it is in the first reference image." plus the empty-place sentence.

## 7. Props

drama_create_prop call: `{"name": "Locket", "object": {"outline": "a flat oval, about one and a half times as long as it is wide", "thickness": "a little thicker than a large coin", "material": "tarnished sterling silver", "colour": "dull grey silver", "size": "palm", "wear": "The edges are rubbed bright from handling."}}`.

A prop earns a picture of its own only if the story hinges on it, it appears in close-up, or it has to match across two or more clips. A character's glasses, masks and hand-held items count as props. Any other object is described in words inside the clip, or set to `no_picture`.

The page produces a square 1:1 picture in the film's light, without references.

- It starts with "A cinematic live-action photograph of one object, alone on a seamless neutral grey surface, three-quarter view, resting in the stable position it takes on its own, the whole object in frame."
- An object larger than a palm takes up most of the frame; a palm-sized one occupies roughly the central third. `size`: `palm` or `large`.
- State the outline and proportions in simple geometric terms, and the thickness by comparing it to something. Avoid size words such as compact, small or mini. `outline`, `thickness`
- Specify the exact material. `material`. The look supplies a directional key light from the upper left that rakes across the material and falls away into soft shadow, the contact shadow, and its picture words.
- Print that the object carries in the story (a name on a label, the rows of a printed list) goes in `print`, as it is seen: the script's exact words when it gives them, else the kind of print ("a grid of rows in small grey type"). Then the page keeps it, and the picture closes with "No captions, no watermark, no logo."; an object with no print closes with "No text, no captions, no watermark, no logo."

## 8. Checks and remakes

- Each result's shape: face and flat-lay 3:4; sheet and location 16:9; prop 1:1. The page handles this.
- Spec check, per call, against the script before it goes out: age number (stated only), origin, skin, eyes, build, hair; every garment of each look and nothing extra; each thing at every end and side and each light source; no names. A call with a missing fact, a youth or revealing word, a loose fit, a loud colour, a shiny fabric or a scene state is refused by the page, which says what to change.
- A picture that fails or meets a content block is left out and the user is told: drama_generate_pictures says which failed and why, and its next call starts each again from the step that failed (a face, an outfit, or a sheet alone). A remake the user asks for (drama_generate_pictures with `redo`) leaves out what was refused; never reword it to get the same content past.
- Nothing paid is made again unless the user asks in person. A new face changes no look already made: the looks keep their sheets, and a look made or remade after it is made from the face then in use.
- Every cast item a clip uses needs its picture, a character its look's sheet, apart from a walk-on with `no_picture`, whom each clip describes in words. A character, place or prop with no picture yet holds back its clips: tell the user which in a single line.

The user sees every picture on the series page as it lands. Their approval of each cost card is their yes: never ask in words whether a face or a sheet is right; change one only when they ask.

## 9. Drawn or 3D styles

Looks in the 2D or 3D family (drama_set_series_settings, look: anime) are drawn: for them, the page builds each picture from text in that look's own layout and medium. The neckline rule for a protected person (every neckline plainly covering) goes into the face and the sheet.

- A face, in the look's medium, and a sheet per look; no flat-lay, since a photograph of laid-out clothes does not belong in a drawing. Here we differ from the one-sheet way: with no first look to draw from, every look needs the face as its anchor.
- The face opens with the look's medium and closes with its avoid list; photographic words are left out. Locations and props follow the same method, in the look's medium.
- The sheet is sent with the face alone and opens with the look's drawn sheet layout and its medium, for example (Anime): "Japanese TV-anime production model-sheet drawing in clean digital cel colour under one clear, even, neutral light." The clothes go in words, from the look's wardrobe.
- Give the profile and each look's wardrobe as facts, as above; in a drawn look a character may also be given as a description alone. The three panels and the one visible face stay.
- A second outfit: drama_add_look, with its own wardrobe or a description of exactly what it wears; its sheet is made from the same face.
