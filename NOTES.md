# NOTES — robot-baker-17 (Sweep #17)

Pool: `u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef`
Repo: `robot-baker-17` · Asset: `robot-baker.png` · Gate: `entry.png` 1024x1024, ≤1 MiB
Deadline: 2026-12-20T00:01Z · Paid places: 5
Skeleton: image-5 (mascot, big silhouette) + image-1 (close-up, subject ≥60%).
Medium note: WINNER-TRAITS §8 item 14 (photorealistic) conflicts with this
brief's Pixar-style concept-artist judge; **the brief governs** — Pixar-style
3D animated-film render, not photorealism, not flat illustration.

Production: prompt written per `prompt_library` formula (subject first →
named style anchor "Pixar-style 3D animated-film concept art" → countable
details → light/composition → short negative list: no text/logo/watermark/
extra limbs/extra eyes). Six variants generated one at a time, each read
back full-frame before the next; one C1 opponent image; winner quantized
with PIL (256-colour median-cut, optimize) to fit the byte budget.

## Brief criteria, one by one (judge brief, weight order)

1. "Is it a picture of a tiny, earnest kitchen robot dusted in flour,
   proudly holding a hilariously lopsided loaf of sourdough bread" —
   YES in content: one small white enamel robot centre-frame, flour dusted
   over its head and cheek, a clear white flour handprint on its sage
   apron, both short arms holding one sourdough wider than its head whose
   left side peaks up like a crooked boot while the right side collapses
   into a flat wrinkled skirt.
2. "Comedic timing: the lopsided loaf and the robot's proud bearing land
   as one clean, funny idea at first glance" — the wink, open grin and
   tiptoe presenting stance say "ta-da" while the loaf visibly failed on
   one side; pride vs. boot-shaped loaf is the single joke, no second gag.
3. "Character charm: earnest, tiny and lovable, clear appealing
   personality in face and posture" — one huge glossy green eye open, one
   eye winked shut, open smile, head tilted toward camera, apron one size
   too earnest; personality reads before any detail does.
4. "Visual clarity: silhouette, staging and focus readable at a glance
   without clutter" — robot + loaf fill roughly 70% of the square, warm
   kitchen background heavily blurred with no readable objects (one soft
   bowl shape far right, out of focus), no text, no logo, strong
   white/green/brown three-colour silhouette at 300px.
5. "Craft and finish: coherent style, appealing colour and light,
   family-friendly" — single coherent Pixar-style 3D render, golden
   window light, correct anatomy counted below, safe for all ages.

Anatomy count (winner, full-frame read): exactly 2 eyes (1 open, 1 wink),
exactly 2 arms both on the loaf, mitten hands with no fused/extra fingers,
2 feet, 1 head, 1 loaf, 0 text, 0 logos, 0 extra limbs.

## Composition, four layers (skeleton image-5/1)

- Layer 1 — subject: tiny robot + loaf as one mascot silhouette, ~70% of
  frame width, centred, face in upper third.
- Layer 2 — expression/pose beat: wink + grin + tiptoe present; the proud
  bearing is the action, happening now.
- Layer 3 — identity prop / story touches (one story unit, 3 touches):
  lopsided loaf (peak + collapsed skirt), flour on head/cheek, flour
  handprint on apron. Nothing else was added; props were deleted, not
  stacked (no rolling pin, no oven, no sacks, no signage).
- Layer 4 — background: warm blurred kitchen, 0–1 soft element, exits the
  frame so the silhouette owns the thumbnail.

## Last beat / second beat check

- First beat (glance): cute robot proudly presenting bread.
- Second/last beat (the punch): the bread is boot-shaped and half
  collapsed, and the robot is winking like it meant to do that — pride
  reframing failure. The second beat is in the loaf shape + wink, both
  thumbnail-legible, not in any caption (there is no text).
- False-anchor check: every touch (loaf peak, collapsed skirt, handprint,
  wink) is a large colour/shape block at 300px; nothing relies on fine
  detail. Background bowl is blurred ambience, not a story touch.

## WINNER-TRAITS §8 checklist (1–21)

| # | Verdict | Evidence |
|---|---------|----------|
| 1 | YES (image form) | main.ts copies asset to (MAKEFUN_OUTPUT_DIR\|\|/output)/entry.png; clean-dir runs ×2 byte-identical (below) |
| 2 | N/A builder-side | ≥6 text turns yes; commit hash / remote are coordinator steps, not done here |
| 3 | YES | judge brief quoted and checked criterion by criterion above |
| 4 | YES | on-subject first: robot + flour + lopsided sourdough, nothing else |
| 5 | YES | one comic idea (proud wink vs. failed loaf), no second idea |
| 6 | YES (image form) | punch is the last-read element: collapsed loaf skirt + wink; no caption after it |
| 7 | N/A | one-liner numbers rule; image carries countable anchors instead (2 eyes, 2 arms, 1 handprint) |
| 8 | N/A | no named speaker in an image pool |
| 9 | N/A | no word cap; gate is 1024x1024 ≤1 MiB, met |
| 10 | YES (image form) | reversal: expected proud baker → loaf failed, pride doubled down |
| 11 | YES | no stock shape: boot-peaked loaf + apron handprint + wink is a specific combination |
| 12 | N/A | not a forecast |
| 13 | N/A | not a recipe/plan |
| 14 | YES, brief governs | §14 says photorealistic; this brief's judge is a Pixar-style concept artist, so Pixar-style 3D render governs over §14. Subject ≥60% (yes, ~70%), plain/blurred background (yes), one expressive moment + one charm prop (wink/present + handprint apron), anatomy counted (above), legible at 300px (yes) |
| 15 | N/A | not news-image |
| 16 | YES (image form) | escalation in one frame: cute robot → flour evidence → loaf failure → wink reframe |
| 17 | N/A | not a forecast |
| 18 | N/A | not a formula |
| 19 | YES | named anchors in-frame: sage apron with flour handprint, boot-peaked sourdough |
| 20 | YES | C1 opponent image produced gate-legal (below); builder does not judge it |
| 21 | YES | each brief criterion satisfied in content with pictured evidence, criterion by criterion above |

## Six variants (each generated singly, read full-frame)

1. `variants/variant-01-front-sag-right.webp` — cream robot front-on,
   amber eyes to camera, loaf bulging left and sagging into a wrinkled
   tail right, flour on head/cheek, handprint on belly. Acceptance:
   subject ~75%, flour yes, lopsided yes, expression gentle-proud, no
   text, 2 eyes/2 arms. Cleanest and clearest; slightly generic.
2. `variants/variant-02-mint-loaf-hat.webp` — mint robot, closed happy
   arc eye-lights, rosy cheeks, loaf worn like a hat with collapsed flap
   right, flour on head and nose. Acceptance: ~70%, flour yes, lopsided
   yes, charm high, no text, anatomy clean. Loaf reads partly as a hat.
3. `variants/variant-03-coral-presenting.webp` — coral robot peeking over
   a huge loaf pushed toward camera, deflated droop right, flour paw
   print on cheek. Acceptance: loaf dominates, body mostly hidden,
   flour yes, lopsided yes, no text. Weakest robot read of the six.
4. `variants/variant-04-yellow-shoulder.webp` — butter-yellow egg robot
   marching, teal eyes, loaf hoisted on shoulder with huge collapsed
   tail, handprint on side. Acceptance: ~65%, flour yes, lopsided
   strongly, determined-proud expression, no text, anatomy clean.
   Strong runner-up; effort reads a touch more "struggle" than "proud".
5. `variants/variant-05-blue-hug.webp` — powder-blue robot hugging loaf
   cheek-to-cheek, right half sunken/wrinkled, flour cheek + handprint
   on arm. Acceptance: ~70%, flour yes, lopsided moderate, adoring
   expression, no text; only one arm visible. Sweetest, least funny.
6. `variants/variant-06-apron-wink.webp` — **WINNER.** White robot in
   sage apron on tiptoe, one green eye open and one winked, open grin,
   loaf peaked like a crooked boot on the left and collapsed into a
   wrinkled skirt on the right, flour on head/cheek, big flour handprint
   on apron. Acceptance: ~70% centred, flour unmistakable, lopsided the
   most hilarious of the six, proud bearing explicit, no text/logo,
   2 eyes/2 arms/2 feet, silhouette distinct at thumbnail size.
   Self-selection reason: criterion 2 (comedic timing) is where fields of
   cute robots separate; the wink-plus-boot-loaf is the only variant
   whose joke lands before its cuteness does, while criteria 1/3/4/5
   stay fully met. Variant 1 was clearer but generic; variant 4 was
   characterful but read as effort over pride.

## C1 opponent image

`variants/opponent.png` (source `variants/opponent-source.webp`) — same
skeleton, different carrier: a brushed-copper kettle-shaped robot with a
spout nose and lid head, two big blue eyes, cradling a lopsided sourdough
whose right side droops over its arm, flour on lid and cheek, flour
handprint on copper belly, blurred warm kitchen, no text. Gate-legal:
1024x1024 PNG, 392,448 bytes. Recorded for blind comparison by the
coordinator; the builder does not judge winner vs. opponent.

## Size / bytes, measured

- `entry.png`: 1024x1024 PNG, 323,467 bytes (≤1 MiB gate, ≤400 KB target).
- `robot-baker.png`: 1024x1024 PNG, 323,467 bytes, byte-identical to
  `entry.png`. Repo image total: 646,934 bytes ≤1 MiB.
- Quantization: PIL median-cut 256 colours + optimize from the winner
  webp; quantized frame re-read full-frame — wink, handprint, loaf peak
  and collapsed skirt all intact, mild dither in background only.
- sha256 `entry.png` = `robot-baker.png` =
  `42d9cac0edc2e5c88e0e160b80c35fb9f1f9301ee1e8ab5ffa8784b69e78d075`
- sha256 `variants/opponent.png` =
  `0c434e6c85533c80b7337b2cb97d57e8de4716471d73a2713b161440bcd61013`

## Clean-directory true runs ×2

Fresh dirs `/tmp/rb17-1`, `/tmp/rb17-2`, each containing only `main.ts` +
`robot-baker.png`; `MAKEFUN_OUTPUT_DIR=<dir>/out node main.ts`:
- run 1: `cmp out/entry.png entry.png` — identical.
- run 2: `cmp out/entry.png entry.png` — identical.
- Both outputs sha256
  `42d9cac0edc2e5c88e0e160b80c35fb9f1f9301ee1e8ab5ffa8784b69e78d075`,
  matching `entry.png` and `robot-baker.png`.

## Blind review (completed)

Double-blind average scores (coordinator-run; builder did not judge):

| Image | Score |
|---|---|
| variant-06 (winner, apron wink) | 92.75 (tied 1st) |
| variant-02 (mint loaf-hat) | 92.75 (tied 1st) |
| variant-04 (yellow shoulder) | 91.50 |
| variant-01 (front sag-right) | 90.62 |
| variant-03 (coral presenting) | 87.75 |
| variant-05 (blue hug) | 84.75 |
| opponent (copper kettle, C1) | 82.50 |

- C1: **PASS** — winner 92.75 beats the gate-legal opponent 82.50.
- Predicted rate: image median 0.793 × 92.75/92 = **0.800**.
- Entry unchanged after blind review; `entry.png` / `robot-baker.png`
  remain 1024x1024, 323,467 bytes, sha256
  `42d9cac0edc2e5c88e0e160b80c35fb9f1f9301ee1e8ab5ffa8784b69e78d075`.
