---
name: pantalytics-cat
description: How to draw and place the MCP Pro cat, the tabby with the purple bundle. Use before making any image, clip, ad, thumbnail or post with the cat, and before putting her on a screen or page.
---

# The MCP Pro cat

**Status: proposal, not decided yet (2026-12-28).** The cat and these rules may
still change. Ask before you use her in something new that goes public.

One small round tabby with a purple cloth bundle is the mascot of MCP Pro. Her
job is to make people stop who do not know us yet, and to show what they cannot
see: AI doing work in Odoo.

## She is always the same

- Small and round, brown-grey stripes, navy ink line, muted watercolour.
- The purple bundle is on her back, or she sleeps on it. Purple is the only accent.
- One cat. No second mascot, clothes, robot parts, 3D or Pixar look.
- The warehouse man in the dust coat is the only drawn person. He never stands
  for a customer or colleague; real people are photographed.

## Pick the scene by what it has to say

| Say | Scene | File in `/images/cat/` |
|---|---|---|
| Systems do not work together | Tangle of thread and old computers | `tangle.webp` |
| Ask in plain language | Tin can phone | `phone.webp` |
| She works with your people | Walking along in the warehouse | `walk.webp` |
| From the old system to Odoo | Pushing the cabinet | `move.webp` |
| It is running | Asleep on the server | `live.webp`, `live-dark.webp` |
| The work is done | Asleep on the bundle | `asleep.webp` |

No scene fits? Make one. If she would only decorate, leave her out.

## Where

- Yes: ads, launches, social posts and videos for MCP Pro, a blog or slide that
  tells a story about it, and the MCP Pro panel.
- In the panel: only an empty page, a wait, the moment something is ready and an
  outage. She moves only while somebody waits.
- No: next to a price, an invoice or an error, in a table, on settings or
  billing, in the logo or an app icon.
- The website: not yet. Its new style has not been chosen; ask first.

## Making a new scene

1. Give FLUX an existing drawing as reference, for example `phone.webp`. A
   description alone gives a different cat.
2. Use this prompt and replace the part in brackets:

   > The exact same small tabby cat as in the reference image: same face, same navy (#1b3a5c) ink line, same muted fur, same soft purple (#9b99ff) cloth bundle. New scene: [what she does and what it shows]. Hand-drawn ink and watercolour. Purple is the only colour accent. Isolated on a perfectly flat pure white background, no ground, no shadow, generous white space. No text, no letters, no logos, no border, not 3D.

3. Dark background: make the scene again on `#001d21` and cut it out after that.
   Never convert a light drawing.
4. Compare face, stripes and bundle with the reference. Different cat? Again.

A clip lasts five seconds at most, plays once and is the only thing that moves.
A longer one needs a pause button (WCAG 2.2.2).
