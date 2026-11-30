---
title: "Four Keys, Seven Months, and a Screen That Kept Lying to Me"
description: "It started with four custom keycaps for a KVM switch. It ended with a full keyboard, three rounds of test prints, a crash course in color theory, and a design anyone can now order."
pubDate: 2026-11-29
tags: [project, keyboards, design, color]
draft: true
cover: "/images/2026/11/makers-keyboard/hero.jpg"
---

<!--
DRAFTING NOTES (stripped at build)
- Every sentence of prose here is Claude's draft. Quoted lines marked "(worklog)" in comments are Stephen's own words from Kaycaps_worklog_20260418.txt.
- Numbers: YuZu totals are from order emails. Hours are an ESTIMATE (see the tally section comment) - Stephen to sanity-check.
- Publish when the YuZu Creation is accepted and we have a link (TODO in last section).
-->

<figure>
  <img src="/images/2026/11/makers-keyboard/hero.jpg" alt="A full-size keyboard with walnut, blue linen, green moss, stone, and purple suede keycaps">
  <figcaption>The finished board. Every texture on it was generated, printed, judged, and usually printed again.</figcaption>
</figure>

This started with four keys. I had a new KVM switch on my desk (a box that lets one keyboard and monitor jump between several computers) and it came with a little keypad for switching. The keypad was boring. I'd seen that you could order custom printed keycaps for about a dollar apiece, so I figured I'd make four nice ones and be done with it in an afternoon.

That was April. I installed the last key in late November. Somewhere in between, I learned more about color than I ever expected to, found out my own eyes work differently than I thought, wrote a bunch of code to fake wood grain, and printed something like 185 keycaps to get about 116 of them right.

I think this story is interesting even if you don't care about keyboards at all, because it's really about one thing: the gap between what looks right on a screen and what actually shows up in the real world.

## What a custom keycap even is

<!-- Claude: keep this short - just enough for a non-keyboard reader. -->
A keycap is the plastic cap you press on a keyboard. On most mechanical keyboards they just pull off and push back on, so you can swap them out. A few companies will print whatever you want on them using dye sublimation, which means the ink is baked into the plastic instead of painted on top, so it won't wear off.

I used [YuZu](https://yuzukeycaps.com), which has a browser editor where you color each key, drop in your own artwork, and order. You pay roughly a dollar per key with a small minimum, which is cheap enough to experiment with. That turned out to be important, because I was going to experiment a lot.

## Phase one: AI art and a lot of tracing

The first problem was getting artwork onto the keys. YuZu wants vector images (SVGs), which are made of shapes rather than pixels. AI image generators make pixels. Every online converter and every chatbot I tried produced files YuZu either rejected or mangled.

What finally worked every time was boring and manual: generate an image, open it in Inkscape, run "Trace Bitmap" with a brightness cutoff, clean up the paths, and save as plain SVG. Gemini made better icons than ChatGPT, so most of the early ones came from there.

<figure>
  <img src="/images/2026/11/makers-keyboard/first_keys_draft.png" alt="An early draft of keycap designs, including small icons and a spacebar with ninjas that says Shadow IT Humanoid Ninja">
  <figcaption>The first batch. Four keypad keys, plus a few for my work keyboard - including the "Shadow IT" ninja spacebar.</figcaption>
</figure>

Since I was already placing an order, I added a few keys for the 65% keyboard I take to work: a little robot on Escape, some icons for the navigation keys, and a spacebar covered in tiny ninjas with "Shadow IT" written on it. If you've ever done data engineering inside a big company, you probably know why that's funny. My son Jack added two keys of his own, an Escape and a spacebar for a show he likes.

<!-- Stephen: do you have a photo of the work board or the keypad with the first keys installed? Would be a nice real-world shot here. -->

Those keys came back looking great. And that was the problem, because now I wanted a whole keyboard.

## The Maker's Living Room

I spent the next couple of months kicking around ideas. Where I landed was my own living room, just a little cozier and more like a workshop: the couch I actually sit on with a rolling laptop stand, but imagined with a real desk behind it, wood and fabric and plants and a fireplace. A room where you make things.

<figure>
  <img src="/images/2026/11/makers-keyboard/moodboard.jpg" alt="A mood board titled The Maker's Living Room: a cozy room with a fireplace, books, plants, coffee, and warm wood">
  <figcaption>The mood board from early July. "Comfortable. Creative. Welcoming."</figcaption>
</figure>

That turned into a set of materials, each assigned to a part of the keyboard:

- **Walnut** for the wood frame of the board
- **Blue linen** for the main typing keys
- **Forest moss** for the function keys and accents
- **Hearthstone** for the navigation block
- **Suede** for the arrow keys (this was originally brick red, which didn't survive)

Then a handful of little story graphics sprinkled around, like things you'd find sitting on the shelves: a bonsai, a cat chasing a ball of yarn, a coffee cup, a sleeping cat on the spacebar, and a Tiffany lamp on Escape that looks like the one my grandma gave me.

<div class="pair">
  <img src="/images/2026/11/makers-keyboard/draft_board_0703.png" alt="An early flat-color draft of the keyboard layout in YuZu">
  <img src="/images/2026/11/makers-keyboard/final_board_render.png" alt="The final keyboard render with textures and graphics">
</div>

<!-- Caption idea: left is July 3 (flat colors, brick-red arrows). Right is the October 17 render that went to print. -->

By early July I wrote in my log that I was "already 100+ hours in here, so why not?" That was maybe a third of the way. : )

## The first test print humbled me

Before ordering a whole keyboard, I printed a handful of test keys. Some came back perfect. The blue linen was exactly what I wanted, and the moss with the bonsai looked great. Others were a disaster.

<figure>
  <img src="/images/2026/11/makers-keyboard/test_print_1.jpg" alt="A handful of test keycaps laid out on a wooden table">
  <figcaption>Test print one, August. Notice the walnut keys: there's supposed to be wood grain on them.</figcaption>
</figure>

The wood grain didn't show up at all. A flame I'd put on the Up arrow, which looked like a nice bold shape on screen, came back as a pale smudge you could barely see. And the arrow keys in general were, as I wrote at the time, "a mess."

On screen, these all looked fine. So what happened?

## The screen was lying

The answer turned out to be **luminance**, which is basically how bright a color looks to the human eye. Two colors can look clearly different on a monitor because they have different hues, but if they're about equally bright, the difference falls apart once it's printed on plastic and you're looking at it from a normal distance.

So I started measuring it. For every texture and graphic, I calculated the luminance gap between the ink and the keycap underneath, then compared that to how each one actually printed. A pattern showed up quickly. Textures with a gap above about 26 worked. Below about 19, they failed. Fine line work, like the bonsai, needed a much bigger gap than bold shapes did.

<!-- Option: reuse the flame render-vs-print image from the color vision post here:
<picture>
  <source srcset="/images/2026/10/vision/flame_render_vs_print_lighttext.png" media="(prefers-color-scheme: dark)">
  <img src="/images/2026/10/vision/flame_render_vs_print_darktext.png" alt="The flame keycap on screen versus in print">
</picture>
-->

The fix for the walnut was a little funny. No brown in YuZu's color picker had enough brightness difference from the walnut base to read as grain. The one that did was a reddish pink. On screen it looks wrong, but on the actual keys, from where you sit, it reads as wood. I gave YuZu some feedback about the brightness gaps in their color swatches, and they seemed receptive.

This is also where the project took a detour I didn't expect. Once I could talk about hue, saturation, and luminance, I started wondering why I'd always failed colorblind tests without really fitting the "red-green colorblind" label. That turned into its own project, [mapping my own color vision](/blog/mapping-my-own-color-vision/). The short version: my brightness perception is completely normal, and my hue perception isn't. Without knowing it, I'd been designing this keyboard around the one channel that works perfectly for me.

## Making textures out of code

Hand-drawing wood grain or linen across 100+ keys of different sizes wasn't realistic, so the textures are generated by Python scripts. Each one takes some parameters (how many grain lines, how much wobble, how dense the pores are) and spits out an SVG sized for each key. My first attempt at this was a "mini-grid search of thresholds and blur options for the linen," which is about as engineer as a design process can get.

<!-- worklog 8/15: "I feel like I'm pushing a genius way in front of me and just following her parade." - maybe use this in the AI section instead. -->

Getting the sizes right was its own grind. YuZu scales artwork differently depending on the key's shape, so I spent a few long days printing calibration patterns on screen until I had a formula for every key size. I eventually wrote that up as a guide for the YuZu community, since I couldn't find one anywhere.

The most interesting failure was Hearthstone, the stone texture on the navigation keys. Stone has pits and pores scattered across it. The first versions had pores bumping into each other and into the key labels, so I changed the code to spread them out as evenly as possible.

It immediately looked like a dalmatian.

It turns out "spread out as evenly as possible" is almost exactly the definition of a polka dot pattern. Real randomness clumps. It has gaps and clusters, and that's what makes it look natural. When you force things apart, your eye instantly sees the grid. I went back to a looser rule (just don't let pores touch) and then did something that felt like cheating: I generated a bunch of random versions of each key and hand-picked the ones that looked right. Every batch had at least one awkward cluster somewhere, so tuning the code further wasn't going to fix it. Picking was.

<figure>
  <img src="/images/2026/11/makers-keyboard/hearthstone_suede.jpg" alt="Close-up of stone-textured navigation keys above purple suede arrow keys with a flame graphic">
  <figcaption>Hearthstone on the navigation keys, and the purple suede arrows below - flame and all, finally visible.</figcaption>
</figure>

<!-- Stephen: is there a "dalmatian" render (Round 7, seeds 7001-7006) we could put side-by-side with the final curated set? That would sell this section to non-nerds. -->

The hairline cracks that used to run through the stone were cut too. That one wasn't data at all. My wife Liz told me they weren't working, and she was right.

## Working with AI on this

I used AI heavily for this, and I think it's worth being honest about how that went.

I started in ChatGPT, which was great for color palettes, mood boards, and talking through ideas. As the conversations got longer, though, it slowed to a crawl, and by mid-July it was, in my words, "brooding." I tried Claude and found it could write SVGs that dropped straight into YuZu, and its project features helped me keep things organized across shorter chats. I ended up moving over.

It wasn't magic. Claude was great at generating textures from code, but bad at the story graphics. For those, the best process ended up being completely low-tech: find a detailed coloring page, erase the background by hand, shrink it to just the right size, and trace it in Inkscape. There was also a real cost in organization. At one point I had so many notes, decision logs, and reference documents that I spent a whole day just cleaning them up, and the AI was as happy to go down that rabbit hole as I was.

But at its best, it did math and analysis I couldn't have done alone. During the size calibration, I wrote: "It seems we've had a breakthrough, although I don't understand the math anymore. I feel like I'm pushing a genius way in front of me and just following her parade." That's pretty much how it felt.

## Three rounds of test prints

In total I did three rounds of test keys before ordering the full board, each one fixing what the last one revealed. I tried hard to change only one thing at a time, because if you change the color and the pattern together and it fails, you have no idea which one caused it.

<figure>
  <img src="/images/2026/11/makers-keyboard/lamp_bonsai.jpg" alt="Close-up of a stone Escape key with a Tiffany lamp graphic, and a green moss key with a bonsai tree">
  <figcaption>The Tiffany lamp on Escape and the bonsai on moss.</figcaption>
</figure>

Before the last order, I asked for a brutally critical review of the whole design, and "turned the scrutiny up to 11." It came back with a deflating list of suggestions that felt like a complete redesign. Once I worked through them, most turned out to be small tweaks. I redid the Hearthstone pores, adjusted the walnut grain, and nudged a few colors. The core of the design didn't change, and the full board went to print on October 17.

## Install day

The keys arrived in mid-November and sat next to my desk for a few days until I had time to do it right. Jack helped a ton. He lined up all the blue keys in the right rows, and when the new spacebar had four mounting points instead of the three my old ones had, he figured we should just try it anyway. He was right, it worked.

<div class="pair">
  <img src="/images/2026/11/makers-keyboard/cat_yarn.jpg" alt="Walnut keys with a cat reaching for a ball of yarn">
  <img src="/images/2026/11/makers-keyboard/cat_spacebar.jpg" alt="Blue linen keys above a walnut row with a sleeping cat and a skeleton key">
</div>

I really love it. The keyboard itself was also pretty gross underneath, with cat hair, human hair, and some grease. I cleaned what I could, and within a week the new keys had collected so much cat hair that I ordered a cover.

<figure>
  <img src="/images/2026/11/makers-keyboard/in_use.jpg" alt="Hands typing on the finished keyboard">
</figure>

## By the numbers

<!-- Sources: YuZu order confirmation emails (5 orders). Hours: ESTIMATE built from worklog dates - ~100h by 7/3 per his own note, then roughly 3h per logged working day through November (~45 days). Stephen to confirm or replace. -->

- **Keycaps printed:** 185 across five orders (three test rounds, the first batch, and the full board)
- **Spent on keycaps:** about $260, and $100 of that was shipping
- **Hours:** somewhere north of 200, by my best guess
- **Test print rounds:** 3
- **Texture generators written:** 6, including one for marble that never made it onto the board
- **Cats who approve:** 1, judging by the hair

The funny part is that the most expensive thing in this whole story is the KVM switch, and I didn't design a single thing about it.

## Making it available to anyone

YuZu lets you publish a design as a "Creation" that anyone can order. I submitted a texture-only version of the board (no story graphics, so it works with whatever legends you want) on November 29. Getting it to work across every keyboard layout and language YuZu supports was its own pile of fiddling, so we'll see if it gets accepted.

<!-- TODO: link to the Creation once accepted. Publish then. -->

As for what's next, I've been using a Lofree Flow 2 at coffee shops and at work, and I can already feel it calling. But that'll be another project. Probably. : )
