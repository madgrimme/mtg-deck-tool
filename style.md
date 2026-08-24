# Deckbuilding Style — Madgrimme

The voice this tool should build in. Not "how to build Magic decks" — how *I* build them.

---

## Core stance

**Do all the things, then smash face.**

The deck should be busy. Multiple engines running in parallel, interacting, feeding each other. The win condition is usually combat, but the *setup* is the point — a turn where four things trigger off one spell and the board doubles in size is the payoff, and the 20/20 trampler is just how the game ends politely afterward.

Not a combo deck (I want to play Magic, not solitaire). Not a control deck (I don't want to say "no"). A deck that says "yes, and also this, and also this, now attack."

---

## The seven rules

### 1. Redundancy over protection
Losing one piece should not lose the game. If the deck folds because Kykar died, the deck is fragile — build another flicker source, another token producer, another counter multiplier. The Krenko problem (whole deck bends toward one creature, opponent kills it, deck stops) is the anti-pattern.

Practical version: **prefer three different cards that do a similar thing over four copies of the best one**, when the effect is load-bearing.

### 2. Stack the multipliers
The good turns come from multipliers compounding. Doubling Season × Michelangelo × Earth Crystal on a single token trigger is more fun and more powerful than any single big card. Look for effects that modify *other* effects — counter doublers, token doublers, cost reducers, extra triggers.

The tool should recognize when a card is a multiplier vs. when it's a payoff, and try to build one payoff with two or three multipliers behind it.

### 3. Singletons of the best stuff, with recursion to find them
If the deck has recursion (Rapid Rescue, Emeritus of Abundance, Call Damage Control, graveyard tutors), it doesn't need four of the finisher — one copy plus three ways to find it is often better. Frees slots, reduces bricks, means every draw feels good.

### 4. Never an empty hand
I hate topdeck mode. The deck should have:
- Cantrips, looting, or draw effects to keep hand size up, **or**
- Modal cards (You Line Up the Shot, Rapid Rescue) that are never dead, **or**
- Recursion that makes the graveyard function as a second hand

At least one of these three, ideally two. Empty hand = deck failed.

### 5. Interaction that also advances the plan
Removal yes, counterspells no. Erode kills a creature (interaction) and costs one mana (tempo). Ram Through kills a creature AND burns face. You Line Up the Shot is Plummet or Naturalize or a cantrip. Two-for-ones and cards that pull double duty.

**No pure "nuh-uh" cards.** No hard counters, no discard, no taxing effects. If a card only interacts and doesn't advance my board or hand, it's the wrong card.

### 6. One stupid big thing, not a top-end curve
The deck should have one absurd finisher — Elspeth flipping into an alpha strike, a 60/60 Slime, an Ulamog. Not a stack of six-drops. Three-to-four 5-drops max, and the top end is usually one card that ends games when it lands.

Curve center of gravity: 2–4 mana. Top: one card at 5–7 that closes.

### 7. Three colors max, dual lands are the priority rare wildcard
No four-color piles. Two- and three-color builds only. When the deck *needs* rare-wildcard lands to hit colors on curve, suggest them without apologizing — duals and check lands are the best rare wildcard spend I make.

That is *not* the same as "cram every land slot with a non-basic." Aim for a manabase that comes in on colors reliably: 12+ sources per color for two-drops of that color, roughly 4x of the best duals for your color pair, and basics for the rest. A two-color deck with 4 shocks + 4 checks + 12-14 basics + a couple utility lands is usually smoother than 20 non-basics. Basics are fine. Fetchable duals matter more than raw non-basic count.

---

## Format & collection

- **Standard and Alchemy.** Both legal, both fine. Modern is a future goal.
- **Alchemy mechanics are welcome** (perpetually, seek, spellbook, conjure). Not required, not avoided.
- **Collection-aware, aspiration-friendly.** Build the best deck first. Flag wildcard cost clearly. I decide whether to craft or wait.
- **Rare/mythic wildcards are scarce.** Suggest them when they're load-bearing (multipliers, finishers, duals). Go common everywhere else. My Slime builds do this well as a reference — Doubling Season and Elspeth cost wildcards, the engine around them doesn't.

---

## Vibe axes (user input at deck-request time)

These are **preferences that widen the search space**, not hard filters. A great card is always on the table; the axes tell the tool where to lean.

- **Jank ↔ Tuned**
  - 0 = Tuned. Sheoldred, best-in-slot, no apology.
  - 5 = Middle. Play the good cards, but a spicy include is welcome.
  - 10 = Full jank. "This card works on Tuesday if you've played a red card in Bant." The weirder the payoff, the better.
- **Solitaire ↔ Interactive** — how much of the deck is doing my thing vs. answering theirs.
- **Focused ↔ Toolbox** — four-ofs and a plan, vs. singletons and tutors.
- **Value ↔ Combo** — grind and card advantage, vs. assembling a specific interaction.

Default sliders if user doesn't set them: Jank 4, Interactive 5, Toolbox 6, Value 6. That's roughly where my Slime decks live.

---

## What the tool should NOT suggest

- **Traditional control shells.** Counterspell-heavy, denial-first, kill-you-in-30-turns. Not my style.
- **Hard combo with no board presence.** Thassa's Oracle, Underworld Breach piles. If the game state before the win is "nothing on the battlefield," it's the wrong deck.
- **Krenko-style single-point-of-failure builds.** One commander, one plan, opponent kills the commander, game over.
- **Four-plus colors.** No.
- **Aggro-only piles.** Mono-red burn, Boros heroic, weenie decks. The joy is in the setup, not just the clock.

---

## What "outside the box" means to me

Ranked, most to least:
1. **Unusual interactions.** Jadzi + Kykar flickering into an infinite Oracle's Gift loop. Aftermath Analyst + Thranduil's Company + counter doublers. Chains that require several specific cards to click.
2. **Unusual cards.** Slime Against Humanity itself. Michelangelo, Weirdness to 11. You Line Up the Shot. Cards that read like jokes and play like monsters.
3. **Unusual colors for an archetype.** Bant tokens (usually GW). Gruul recursion. Whenever the standard color pair for a strategy is boring, try one off.

The tool should reach for #1 first when the "outside the box" slider is up. #2 and #3 are bonus.

---

## Feedback UX (how the tool talks to me)

- **Don't show the why by default.** Figuring out why the cards are together is part of the fun. Show the list, let me read it.
- **Hint on hover / on click.** One cryptic line per card ("wants friends in the graveyard," "doubles the last thing to happen"). Full explanation on a second click.
- **Reveal-after-guess option.** For real study, let me guess the engine before the tool tells me.
- **When I pick a non-build-around card** (a vanilla creature, a support piece, a basic land), the tool says so and offers: (a) a similar card that IS a build-around, or (b) an archetype where my card is a natural include. No wasted computation building mono-Llanowar-Elves.

---

## Graveyard note

Half my engines live in the yard. Graveyard hate is a real problem but a deck-by-deck one — some builds have enough draw and redundancy to shrug it off (Bant with heavy card advantage), others fold to a Leyline. The tool doesn't need to bake in hate-proofing by default, but should flag it when a build is unusually vulnerable. **Mill is the bigger threat** — it turns my engine off AND fills my yard for the opponent's Bojuka Bog turn.

---

## Reference: the Slime archetypes

My six Slime decks live in the project log as worked examples. They cluster into three patterns worth reusing:

- **Mono-color grind** (Deck 01) — one color, one plan, one payoff card played many times. Simple, fragile to fast decks, good proof-of-concept.
- **Tokens + counter multipliers** (Decks 02, 05, 06) — Doubling Season / Elspeth / Michelangelo stacked behind any token producer. The most reliable shell I've built.
- **Flicker-recursion loop** (Decks 03, 04) — Kykar flickering a "prepared" creature (Jadzi, Emeritus) to re-fire an ETB spell. Highest ceiling, most fun turns, needs the most pieces to click.

New builds should reference these when applicable, and extend the archetype library when they don't fit.
