---
title: "So a Legally Blind Guy Picks the Colors for a Keyboard..."
description: "Stop me if you've heard this one before. I started with a simple goal - a better ergonomic setup for my home office - and ended with something completely different - a keyboard design that anyone can now order. In between, I learned a lot about design, how to effectively use AI, and even a little about my own vision."
pubDate: 2026-12-17
tags: [project, keyboards, design, color]
featured: true
cover: "/images/2026/11/makers-keyboard/hero.jpg"
---

<figure>
  <img src="/images/2026/11/makers-keyboard/hero.jpg" alt="A full-size keyboard with walnut, blue linen, green moss, stone, and purple suede keycaps">
  <figcaption>The finished board. Every texture on it was generated, printed, judged, and usually printed again.</figcaption>
</figure>

I bought a KVM switch (a box that lets one keyboard and monitor jump between several computers) to make switching between my admittedly excessive number of laptops a little simpler. I disovered that I could attach a little keypad and program the keys to make the jumps for me. The keypad was boring. I'd seen that you could order custom printed keycaps for about a dollar each, so I figured I'd make four nice ones and be done with it in an afternoon.

<figure>
  <div class="pair">
    <img src="/images/2026/11/makers-keyboard/keypad_blank.jpg" alt="A small blank white four-key macro keypad held in a hand">
    <img src="/images/2026/11/makers-keyboard/keypad_keys.jpg" alt="The keypad with four custom keys: a robot, a D-pad, a twenty-sided die with a dragon, and a ninja at a laptop">
  </div>
  <figcaption>Before and after. Left photo from the keypad's <a href="https://www.amazon.com/dp/B09PDF6ZNM">Amazon listing</a>.</figcaption>
</figure>

That was April. And I did finish that design, however, the KVM is now gone and these keys are just a decorative artifact. Between then and now I learned more about color than I ever expected to, found out my own eyes work differently than I thought, discovered how to use AI for writing code, and printed dozens of keycaps in order to get my design just right.

I think this story is interesting even if you don't care about keyboards at all, because it's really about how tenacity and openness to discovery can lead to something fascinating and fulfilling.

## What a custom keycap even is

A keycap is the plastic cap you press on a keyboard. On most mechanical keyboards they just pull off and push back on, so you can swap them out. A few companies will print whatever you want on them using dye sublimation. The design is printed onto a sheet of transfer paper, which is wrapped tightly around the keycap and heated. The heat turns the ink into a gas that soaks into the plastic itself, so it won't wear off. The catch is that the ink spreads a little as it soaks in, so dark marks come out slightly fatter and thin light lines get squeezed. That will matter later.

I used [YuZu](https://yuzukeycaps.com), which has a browser editor that lets you color each key, drop in your own artwork, and order a print to be delivered to your house. You pay roughly a dollar per key with a small minimum, which is cheap enough to experiment with. That turned out to be important since I'm an engineer - not a designer - by trade and on top of that, I'm a visually impaired one, : ).

## Phase one: AI art and a lot of tracing

The first problem was getting artwork onto the keys. YuZu wants vector images (SVGs), which are made of shapes rather than pixels. AI tools can make SVGs, but every online converter and every chatbot I tried produced files YuZu either rejected or mangled.

What finally worked every time was actually quite tedious: generate an image, open it in Inkscape, run "Trace Bitmap" with a brightness cutoff, clean up the paths, and save as plain SVG. Gemini made better icons than ChatGPT, so most of the early ones came from there.

<figure>
  <img src="/images/2026/11/makers-keyboard/first_keys_draft.png" alt="An early draft of keycap designs, including small icons and a spacebar with ninjas that says Shadow IT Humanoid Ninja">
  <figcaption>The first batch, as designed in YuZu: four keypad keys, a few for my work keyboard, and my son's two Chainsaw Man keys.</figcaption>
</figure>

Since I was already placing an order, I added a few keys for the 65% keyboard I take to work: a little robot on Escape, some icons for the navigation keys, and a spacebar covered in tiny ninjas with "Shadow IT" written on it. If you've ever done data engineering inside a big company, you probably know why that's funny. My son added two keys of his own, an Escape and a spacebar for an anime he likes.

<figure>
  <img src="/images/2026/11/makers-keyboard/work_board_april.jpg" alt="A black 65% keyboard with a green robot Escape key, purple navigation icon keys, and a green Shadow IT Humanoid Ninja spacebar">
  <figcaption>The work keyboard after the first order.</figcaption>
</figure>

<!-- Optional: work_board_june.jpg (vertical shot with the June additions - chart, code brackets, brain, handshake icons) is also in the folder if you want a before/after pair here. -->

Those keys came back looking great. It was kind of like winning on the first pull of a slot machine - now I just wanted to do it again.

## The Maker's Living Room

I spent the next couple of months kicking around ideas for a full keyboard design. Where I landed was my own living room, just a little cozier and more like a workshop: the couch I actually sit on, wood bookshelves, a fireplace, and a window to the forest outside - a room where you make things.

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

## A humbling test print

Before ordering a whole keyboard, I printed a handful of test keys. Some came back perfect. The blue linen was exactly what I wanted, and the moss with the bonsai looked great. Others were a disaster.

<figure>
  <img src="/images/2026/11/makers-keyboard/test_print_1.jpg" alt="A handful of test keycaps laid out on a wooden table">
  <figcaption>Test print one, August. Notice the walnut keys: there's supposed to be wood grain on them.</figcaption>
</figure>

The wood grain didn't show up at all. A flame I'd put on the Up arrow, which looked like a nice bold shape on screen, came back as a pale smudge you could barely see. And the arrow keys in general were, as I wrote at the time, "a mess."

On screen, these all looked fine. So what happened?

## The screen was lying

The answer turned out to be **luminance**, which is basically how bright a color looks to the human eye. Two colors can look clearly different on a monitor because they have different hues, but if they're about equally bright, the difference falls apart once it's printed on plastic that you are viewing from a normal distance.

So I started measuring it. For every texture and graphic, I calculated the luminance gap between the ink and the keycap underneath, then compared that to how each one actually printed. A pattern showed up quickly. Textures with a gap above about 26 worked. Below about 19, they failed. Fine line work, like the bonsai, needed a much bigger gap than bold shapes did.

<picture>
  <source srcset="/images/2026/10/vision/flame_render_vs_print_lighttext.png" media="(prefers-color-scheme: dark)">
  <img src="/images/2026/10/vision/flame_render_vs_print_darktext.png" alt="The flame keycap on screen versus in print">
</picture>

So I had to get creative, and Claude was a huge help here. For instance, no brown in YuZu's color picker had enough brightness difference from the walnut base to read as grain. The one that did was actually a dark red. On screen it looks a little suspect, but on the actual keys, from where you sit, it reads as wood. I gave YuZu some feedback about the brightness gaps in their color swatches, and they seemed receptive. I'm hoping we see some of those closed in the future, but it is also an interesting design constraint, even if atrificial.

This is also where the project took a detour I didn't expect. Once I could speak comfortably about hue, saturation, and luminance, I started wondering about my own vision and whether this could help me understand it better. That turned into its own project, [mapping my own color vision](/blog/mapping-my-own-color-vision/). The short version: my brightness perception is completely normal, and my hue and saturation perception isn't. Without knowing it, I'd been designing this keyboard around the one channel that works perfectly for me.

## Making textures out of code

Hand-drawing wood grain or linen across 100+ keys of different sizes wasn't realistic, so the textures are generated by Python scripts. Each one takes some parameters (how many grain lines, how much wobble, how dense the pores are) and spits out an SVG sized for each key. My first attempt at this was a "mini-grid search of thresholds and blur options for the linen," which is about as engineer-y as a design process can get.

<!-- Claude draft (montage intro) - edit freely -->
Every material went through a lot of versions. Here's roughly how each one evolved, from the first thing the code produced in July to what actually came back from the printer.

<figure>
  <img src="/images/2026/11/makers-keyboard/evo_walnut.png" alt="Walnut texture evolution: brown zigzag lines, then smoother red-purple grain, then the printed key">
  <figcaption>Walnut. The first grain had hard angles and brown ink that vanished in print. The fix was smoother, looping lines in a red that has enough brightness contrast to show up.</figcaption>
</figure>

<figure>
  <img src="/images/2026/11/makers-keyboard/evo_linen.png" alt="Blue linen texture evolution: an early weave, a regenerated weave, and the printed keys">
  <figcaption>Blue linen. The easiest one - it worked almost from the start and mostly needed resizing.</figcaption>
</figure>

<figure>
  <img src="/images/2026/11/makers-keyboard/evo_moss.png" alt="Moss texture evolution: vertical bark lines, large moss flecks, finer flecks, and the printed key">
  <figcaption>Forest moss. It started as bark, became big flecks, and ended up as finer, grayer flecks.</figcaption>
</figure>

Getting the sizes right was its own grind. YuZu scales artwork differently depending on the key's shape, so I spent a few long days printing calibration patterns on screen until I had a formula for every key size. I eventually wrote that up as a guide for the YuZu community, since I couldn't find one anywhere. It was absolutely grueling, and for the sake of keeping this interesting, that's all I'll say.


The most interesting failure was Hearthstone, the stone texture on the navigation keys. Stone has pits and pores scattered across it. The first versions had pores bumping into each other and into the key labels, so I changed the code to spread them out as evenly as possible.

It immediately looked like a dalmatian.

<figure>
  <img src="/images/2026/11/makers-keyboard/evo_hearthstone.png" alt="Hearthstone texture evolution: a terrazzo cluster, a version with hairline cracks, an evenly spaced dalmatian pattern, a hand-picked set, and the printed keys">
  <figcaption>Hearthstone, the hardest material on the board. Terrazzo in July, cracks in September (later cut), the dalmatian, the hand-picked set, and the final print.</figcaption>
</figure>

It turns out "spread out as evenly as possible" is almost exactly the definition of a polka dot pattern. Real randomness clumps. It has gaps and clusters, and that's what makes it look natural. When you force things apart, your eye instantly sees the grid. I went back to a looser rule (just don't let pores touch) and then did something that felt like cheating: I generated a bunch of random versions of each key and hand-picked the ones that looked right. Every batch had at least one awkward cluster somewhere, so tuning the code further wasn't going to fix it. Picking was.

<figure>
  <img src="/images/2026/11/makers-keyboard/hearthstone_suede.jpg" alt="Close-up of stone-textured navigation keys above purple suede arrow keys with a flame graphic">
  <figcaption>Hearthstone on the navigation keys, and the purple suede arrows below - flame and all, finally visible.</figcaption>
</figure>


The hairline cracks that used to run through the stone were cut too. That one wasn't data at all. My wife told me they weren't working, and she was right.

<!-- Claude draft (suede section) - from worklog 7/6-7/11, test print 1 photos, Texture_Generators_Reference.md, and color_contrast_methodology.md. Edit freely. -->
Suede, on the arrow keys, was the second-hardest material after Hearthstone. My first attempts used the same trick as the icons: find a photo of real suede and trace it in Inkscape. That gave me blotches, not fabric. Adding a layer of little fiber strokes on top looked better on screen, but the first test print came back pale and splotchy, and the flame I'd put on the Up arrow nearly vanished on it.

<figure>
  <img src="/images/2026/11/makers-keyboard/evo_suede_1.png" alt="Early suede attempts: two blotchy traced photos, a trace with fiber strokes, and two pale, splotchy test-print keys, one with a faint flame">
  <figcaption>Suede, round one: tracing photos of real suede. The two keys on the right are from the first test print.</figcaption>
</figure>

In August I switched to generating the strokes in code. Too bold and it looked like fur. Too mild and it disappeared. There was also a strange problem with direction: a lighter ink, even with plenty of contrast, made the suede look shiny, like light catching leather. Darker strokes read as soft and brushed.

<figure>
  <img src="/images/2026/11/makers-keyboard/evo_suede_2.png" alt="Code-generated suede: a sparse single layer, a bold version, a mild version, and a blended version across the arrow cluster">
  <figcaption>Round two: strokes generated in code, then a bold-versus-mild test across the whole arrow cluster.</figcaption>
</figure>

What finally worked is the only texture on the board built from two separate SVGs in two different colors, stacked on the same key: one set of darker strokes and one slightly lighter. Together they read as a nap that catches the light a little differently from spot to spot, which is what real suede does.

<figure>
  <img src="/images/2026/11/makers-keyboard/evo_suede_3.png" alt="The two suede layers, a darker and a lighter set of strokes, shown separately, combined, and printed">
  <figcaption>The final suede: two layers, two inks, one key.</figcaption>
</figure>

## Working with AI on this

I used AI heavily for this, and I think it's worth being honest about how that went.

I started in ChatGPT, which was great for color palettes, mood boards, and talking through ideas. As the conversations got longer, though, it slowed to a crawl, and by mid-July it was, in my words, "brooding." I tried Claude and found it could write SVGs that dropped straight into YuZu, and its project features helped me keep things organized across shorter chats. I ended up moving over.

It wasn't magic. Claude was great at generating textures from code, but bad at the story graphics. For those, the best process ended up being completely low-tech: find a detailed coloring page, erase the background by hand (using a mouse, freehand, in Microsoft Paint), shrink it to just the right size, and trace it in Inkscape. There was also a real cost in organization. At one point I had so many notes, decision logs, and reference documents that I spent a whole day just cleaning them up, and the AI was actually quite helpful there.

When it was really at its best, it did math and analysis I couldn't have done alone. During the size calibration, I wrote: "It seems we've had a breakthrough, although I don't understand the math anymore. I feel like I'm pushing a genius way in front of me and just following her parade." That's pretty much how it felt.

## Three rounds of test prints

In total I did three rounds of test keys before ordering the full board, each one fixing what the last one revealed. I tried hard to change only one thing at a time, because if you change the color and the pattern together and it fails, you have no idea which one caused it.

<figure>
  <img src="/images/2026/11/makers-keyboard/lamp_bonsai.jpg" alt="Close-up of a stone Escape key with a Tiffany lamp graphic, and a green moss key with a bonsai tree">
  <figcaption>The Tiffany lamp on Escape and the bonsai on moss.</figcaption>
</figure>

Before the last order, I asked for a brutally critical review of the whole design, and "turned the scrutiny up to 11." It came back with a deflating list of suggestions that felt like a complete redesign. Once I worked through them, most turned out to be small tweaks. I redid the Hearthstone pores, adjusted the walnut grain, and nudged a few colors. The core of the design didn't change, and the full board went to print on October 17.

## Install day

The keys arrived in mid-November and sat next to my desk for a few days until I had time to do it right. My youngest son helped a ton. He lined up all the blue keys in the right rows based on the shape (since there are no letters and numbers to use as a guide), and when the new spacebar had four mounting points instead of the three my old ones had, he figured we should just try it anyway. He was right, it worked!

<div class="pair">
  <img src="/images/2026/11/makers-keyboard/cat_yarn.jpg" alt="Walnut keys with a cat reaching for a ball of yarn">
  <img src="/images/2026/11/makers-keyboard/cat_spacebar.jpg" alt="Blue linen keys above a walnut row with a sleeping cat and a skeleton key">
</div>

I really love it. The keyboard itself was also pretty gross underneath, with cat hair, human hair, and some grease.

<div class="pair">
  <img src="/images/2026/11/makers-keyboard/dirty_1.jpg" alt="Blue mechanical switches under the removed keycaps, surrounded by dust and hair">
  <img src="/images/2026/11/makers-keyboard/dirty_2.jpg" alt="Close-up of a switch tangled in cat hair and crumbs">
</div> I cleaned what I could, and within a week the new keys had already collected so much cat hair that I ordered a cover.

<figure>
  <img src="/images/2026/11/makers-keyboard/cover_on.jpg" alt="The finished keyboard under a clear acrylic cover">
  <figcaption>Under its new clear acrylic cover.</figcaption>
</figure>

<figure>
  <img src="/images/2026/11/makers-keyboard/cats_strip.jpg" alt="Three photos of two cats in a bed mounted to the desk by the window: one tabby, one black and white, and both together">
  <figcaption>The reason for the cover.</figcaption>
</figure>

<figure>
  <img src="/images/2026/11/makers-keyboard/in_use.jpg" alt="Hands typing on the finished keyboard">
</figure>

## By the numbers

- **Keycaps printed:** 185 across five orders (three test rounds, the first batch, and the full board)
- **Spent on keycaps:** about $260, and $100 of that was shipping
- **Hours:** somewhere north of 300, by my best guess
- **Test keys printed:** 30, ten in each of three rounds
- **Textures generated:** about 480, and 62 of them made it onto the board
- **Graphics created:** over 200, and 28 of them made it onto the board
- **Texture generators written:** 6, including one for marble that never made it onto the board
- **Cats who approve:** 2, judging by the hair

The most expensive thing in the whole project was actually the KVM, which I don't even use anymore, : ).

## Making it available to anyone

YuZu lets you publish a design as a "Creation" that anyone can order. I submitted a texture-only version of the board (no story graphics, so it works with whatever legends you want) on November 29, and it was approved on December 15 with a review note that does a pretty good job of summarizing the way I tend to interact with systems: "It's a bit unusual but ticked the boxes in our system." You can find it here: [Maker's Studio (Texture Only)](https://yuzukeycaps.com/creations/makers-studio-texture-only).

As for what's next, I've been using a Lofree Flow 2 at coffee shops and at work, and I can already feel it calling. But that'll be another project. Probably. : )

<figure>
  <img src="/images/2026/11/makers-keyboard/lofree.jpg" alt="A Lofree Flow 2 low-profile keyboard with gray keycaps and a silver frame">
  <figcaption>Next victim?</figcaption>
</figure>

