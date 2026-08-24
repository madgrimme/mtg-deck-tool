# Archetype Library — Madgrimme

Reusable deck patterns, seeded from the Slime project and extended as new builds prove out. Each archetype names the pattern, the pieces that make it click, the multipliers that scale it, common failure modes, and example decks.

The app uses this file as vocabulary. When a user picks a card, the tool checks which archetypes that card fits — as a trigger, engine piece, multiplier, or payoff — and suggests directions from here rather than reinventing the pattern each time.

---

## How to read an entry

- **Trigger card(s)** — the build-around. The card that makes someone pick this archetype in the first place.
- **Engine pieces** — the load-bearing supports. Without at least 2-3, the archetype doesn't function.
- **Multipliers** — cards that scale the payoff. Optional but this is where the fun turns come from.
- **Payoffs / finishers** — how the deck ends games.
- **Colors** — the natural color pair(s), plus notable off-color splashes worth trying.
- **Failure modes** — what folds this deck, and whether it's fixable in-archetype.
- **Example decks** — pointers to worked builds.
- **Variance** — how consistent vs. explosive the archetype is. Consistency-heavy decks win a lot of medium games; variance-heavy decks blow out or fizzle.

---

## Archetype 01 · Mono-Color Grind

**Trigger card(s):** A single build-around played in high count (12-18 copies of one effect, or one card that scales with count). Slime Against Humanity is the type example — the whole deck is "cast this many times."

**Engine pieces:**
- Ramp to hit the payoff on curve (Llanowar Elves, one-mana dorks)
- Graveyard fuel if the payoff scales with yard count (Midnight Tilling, Sage of the Fang)
- Early bodies to not die before the payoff comes online (Bristly Bill)

**Multipliers:**
- Counter or effect doublers relevant to the payoff (Doubling Season for +1/+1, Michelangelo for +1 to every counter, Earth Crystal for stacking)
- Mana sinks that convert extra mana into more triggers

**Payoffs / finishers:** The build-around itself, cast large. Trample or evasion is important — a 20/20 that gets chumped forever is a bad 20/20.

**Colors:** Mono (usually green for ramp + trample, occasionally mono-black or mono-red for their own reasons). Splash breaks the archetype's identity; if you're splashing, you're building Archetype 02 or 03.

**Failure modes:**
- Fast aggro that races before the payoff comes online — mono-color has no cheap interaction, so this is the biggest risk
- Removal on the payoff before combat — mitigated by casting a second copy same or next turn
- Graveyard hate if the payoff scales with yard — mitigated by having a floor value that ignores yard

**Variance:** Consistent (single plan, redundant pieces) but low ceiling. Rarely explodes, rarely fizzles. Good proof-of-concept for a card; usually not the strongest home for it.

**Example decks:** Slime 01 (Mono-Green Slime)

**When to suggest:** User picks a card that scales with its own count, or a card that says "any number of copies," and wants the simplest possible shell to see if the payoff works.

---

## Archetype 02 · Tokens + Counter Multipliers

**Trigger card(s):** Any card that makes tokens or puts +1/+1 counters on things. The wider the trigger — "whenever a creature enters," "at your end step" — the better.

**Engine pieces:**
- 2-3 different token producers so removing one doesn't shut off the plan (Kykar spirits, Jadzi fractals, Slime oozes, Elspeth passive)
- A wide-board enabler (planeswalker with a token-making 0 or +1, a repeatable ETB)
- Enough creatures on the ground early that the multipliers matter when they land

**Multipliers (the fun part):**
- Doubling Season — the reference multiplier; doubles counters and tokens both
- Michelangelo, Weirdness to 11 — +1 to every counter placement
- The Earth Crystal — stacks with everything else
- Elspeth, Storm Slayer — passive doubles all token creation
- Anointed Procession-style effects when in white

The joy of this archetype is stacking three or four of these behind one trigger. A single token event becomes eight 10/10s.

**Payoffs / finishers:** Alpha strike. Elspeth 0 grants flying + counter to every creature → Michelangelo bumps → Doubling Season doubles → game.

**Colors:** GW is the classic (Selesnya tokens). Bant (GWU) adds card advantage and flicker. Naya (GWR) adds removal and burn but stretches the manabase. Mardu (BRW) exists but wants different multipliers (aristocrats, not +1/+1).

**Failure modes:**
- Board wipes before multipliers land — mitigated by singleton recursion (Rapid Rescue, Emeritus)
- Creature-based lifegain (Soul Warden, Pest Mascot) — hard in mono/two-color, splash red for Ram Through
- Slow starts if multipliers don't show up — mitigated by having token production that's fine unmultiplied

**Variance:** Medium-high. Consistent floor (tokens are always tokens), explosive ceiling when multipliers stack. Most reliable archetype in the library.

**Example decks:** Slime 02 (Selesnya), Slime 05 (Bant Support), Slime 06 (Gruul Pauper)

**When to suggest:** User picks a token producer, a counter multiplier, or a planeswalker with a 0/+1 that makes tokens or distributes counters.

---

## Archetype 03 · Flicker-Recursion Loop

**Trigger card(s):** A creature with a powerful ETB that's re-armable (Jadzi's "prepared" mechanic, Emeritus's regrowth, similar cards where casting a specific spell "unlocks" them once and they can be re-locked).

**Engine pieces:**
- A flicker source that triggers off noncreature spells (Kykar, Zephyr Awakener is the reference)
- The re-armable creature (Jadzi, Emeritus of Abundance)
- The spell the creature grants you (Oracle's Gift, Regrowth-equivalent)
- Card selection to find the pieces (looting, Rapid Rescue tutoring from yard, Kiora entry loot)

**Multipliers:**
- Counter/token multipliers if the ETB spell makes tokens with counters (Doubling Season → 8 Fractals instead of 4)
- Cost reducers or extra-cast effects for the noncreature spell that triggers the flicker

**Payoffs / finishers:** The looped ETB, cast many times. Fractals get big, mana pools fill, boards flood. The loop itself often ends games because opponents can't interact with the process.

**Colors:** Bant (GWU) is the natural home — U for flicker + card selection, G for the ramp and creatures, W for the removal and lifegain. Jeskai (WUR) is possible with red flicker sources but loses green's ramp.

**Failure modes:**
- The loop requires several specific pieces — if any of the three (flicker source + trigger creature + trigger spell) is missing, no loop. Redundancy is critical: 2-3 flicker sources, 2 recursion creatures, multiple cast-the-spell-again lines.
- Removal on the trigger creature between loop turns — mitigated by recursion (Rapid Rescue, Call Damage Control)
- Counterspell decks — the loop involves casting spells opponents can respond to. Not fixable in-archetype; just a bad matchup.
- Mill — the recursion package assumes cards in yard AND library; mill can turn off the second half

**Variance:** High. Fewer redundancies than tokens, higher ceiling. Games where the loop assembles turn 4-5 are unwinnable for opponents; games where it doesn't assemble are grindy.

**Example decks:** Slime 03 (Bant Flicker Core), Slime 04 (Bant Landfall Engine)

**When to suggest:** User picks a re-armable ETB creature, a flicker effect that triggers off noncreature spells, or a "cast a copy of this from exile" card.

---

## Cross-archetype notes

**Recursion package**
The best cards can be singletons if you can find them. Recursion cards that show up across archetypes:

- Rapid Rescue ({G} instant, mill 2 + tutor a permanent + gain 2) — MVP of the current build
- Emeritus of Abundance — Jadzi with Regrowth instead of Oracle's Gift, flicker-loopable
- Call Damage Control — 2 mana returns two permanent types
- Ishgard, the Holy See — a Plains that also returns two enchantments as a sorcery

Any deck with a recursion suite of 4+ cards can safely run singletons of its top-end and expect to find them.

**Counter/token multiplier stack**
The full multiplier stack is: Doubling Season + Michelangelo + Earth Crystal. All three at once turns any counter or token effect into a game-ending event. Any two of them is still very strong. Ideally at least one is in the deck; two is comfortable; three is greedy but explosive.

**Cross-archetype enablers**
Some cards don't belong to an archetype — they make several archetypes better. These are worth considering in almost any build where the colors fit:

- **Agatha's Soul Cauldron** — sac outlet + exile-from-graveyard payoff + mana rock in the colors of exiled creatures. Fits Tokens (distribute counters to tokens), Aristocrats (sac outlet + bank abilities), and any graveyard-heavy shell. When a card is legal in your colors and fits three or more archetype patterns, promote it in the consideration set.

**Elf tribal enabler**
Not an archetype on its own in this library, but Thranduil's Company and the elf package (Llanowar, Aftermath Analyst, Emeritus of Abundance are all elves) show up as a splash into other archetypes. Thranduil's landfall trigger is a hidden multiplier — worth considering whenever an archetype already runs 3+ elves.

**Modal card floor**
Cards that are never dead (You Line Up the Shot, Rapid Rescue) fit any archetype. Prefer these over narrow answers when filling flex slots.

---

## Adding new archetypes

New builds that don't fit these three patterns should add a new entry rather than force-fit an existing one. Two kinds of entries live here:

**Proven archetypes** (01–03 above) — worked backwards from actual decks. Every proven entry has 1-3 example builds. When a speculative entry (below) produces a working deck, promote it.

**Speculative archetypes** (04+ below) — patterns the pieces exist for in Standard/Alchemy but haven't been built out. The tool can suggest these with a "you'd be pioneering it" flag. Failure is a data point — edit the entry or delete it if the pattern doesn't hold.

### Archetype mashups

When a picked card fits two archetypes at once, the tool should offer the mashup rather than picking one. The Slime project already did this once: Bant tokens (Selesnya's usual home) fused with Bant flicker to produce Slime 03-05. The intersections are where new archetypes get born.

Rules for mashups:
- Only fuse two archetypes at a time (three-way is a four-color pile)
- Colors have to overlap or add cleanly (Tokens WG + Flicker WU = Bant, fine; Tokens WG + Aristocrats WB = Abzan, fine; Tokens WG + Storm UR = five colors, no)
- One archetype provides the payoff, the other provides the engine or the resilience
- Mashups start as speculative entries and graduate when a build works

---

## Speculative archetypes

These are seeded — the tool can suggest them, but they need actual builds to move up. Add notes when you playtest.

### 04 · Aristocrats (sacrifice + death triggers) — *speculative*

**Trigger card(s):** A creature or enchantment that triggers when your creatures die, or a free/cheap sacrifice outlet.

**Engine pieces:** Sac outlet (Viscera Seer-style), token producers to feed it, death-trigger payoffs (drain effects, +1/+1 counters, card draw on death).

**Multipliers:** Doubling Season still helps if death triggers include tokens. Anointed Procession. Anything that lets a creature die twice (persist, undying, blink-and-return).

**Colors:** BW is classic. BG for recursion. Mardu (BRW) for burn + drain.

**Failure modes:** Board wipes that exile. Graveyard hate. Life-total races where drain isn't fast enough.

**Mashup with 02 (Tokens+Multipliers):** Very natural — tokens feed the sac outlet, multipliers make more tokens. Doubling Season doubles both the tokens *and* the tokens that die. Standard/Alchemy needs a strong sac outlet at common or uncommon for this to work; flag if that piece is missing.

**Why it fits Madgrimme:** Multiple triggers off one action, multipliers stack, combat is optional but usually happens anyway. If a strong sac outlet exists in Standard right now, this is probably the most obvious next archetype to build.

### 05 · Enchantress (draw-on-cast) — *speculative*

**Trigger card(s):** A creature or enchantment that draws a card whenever you cast an enchantment.

**Engine pieces:** Cheap enchantments that do things beyond drawing (auras with utility, ETB enchantments, cantripping enchantments). Enough enchantments to actually trigger the draw a lot.

**Multipliers:** Anything that copies enchantments. Doubling Season if enchantments create tokens or counters. Cost reducers.

**Colors:** GW is traditional. Bant works with U for extra card selection.

**Failure modes:** Enchantment hate (Requisition Raid, generic disenchants). No enchantress card = no deck.

**Mashup with 03 (Flicker-Recursion):** Interesting — if a flicker source triggers off enchantments cast, you get the same Kykar-style loop with different pieces. Depends on whether such a card exists in current Standard.

**Why it fits Madgrimme:** Never empty hand (rule 4), the draw *is* the plan, and it advances the board simultaneously. Textbook "do all the things."

### 06 · Landfall (standalone) — *speculative*

**Trigger card(s):** A creature or planeswalker that triggers on lands entering. Distinct from Slime 04's Analyst combo — this is landfall as the *whole* plan, not as part of a Slime setup.

**Engine pieces:** Fetch effects, land-recursion (Aftermath Analyst still), lands-that-return-as-lands, extra-land-drop effects.

**Multipliers:** Thranduil's Company + counter multipliers is already the known stack. Consider "landfall triggers twice" cards if they exist.

**Colors:** Green core. Splash red for Valakut-style burn, splash blue for card selection off landfall, splash white for Ancient Greenwarden equivalents.

**Failure modes:** Mana-flood decks can drown themselves. Lands-matter is fragile to graveyard hate on the recursion package.

**Mashup with 02 (Tokens+Multipliers):** Already happening in Slime 04. Question is whether landfall stands on its own without the token payoff — i.e., can it just kill with Thranduil-buffed creatures directly?

### 07 · Spells-matter / Prowess+ — *speculative*

**Trigger card(s):** Creatures that grow, trigger, or produce tokens off noncreature spell casts.

**Engine pieces:** Cheap spells (cantrips, small removal), a critical mass of noncreature spells (18+), payoffs that stack (multiple prowess creatures out at once).

**Multipliers:** Copy-spell effects. Cost reducers (spells cost {1} less). Cards that let you cast spells from unusual zones.

**Colors:** UR is classic. Jeskai (WUR) adds removal. Izzet with a green splash gives ramp for the payoffs.

**Failure modes:** Board wipes (all your prowess creatures are small without spells stacked). Life gain if the plan is aggro-lean.

**Mashup with 03 (Flicker-Recursion):** Kykar already triggers off noncreature spells for flicker. A prowess+flicker deck is Kykar as both trigger-caster and payoff — worth exploring.

**Mashup with 04 (Aristocrats):** Odd pairing but if a card exists that says "whenever you cast a noncreature spell, create a Spirit and sacrifice a creature," the seed is there.

### 08 · Reanimator (cheat big things in) — *speculative*

**Trigger card(s):** Reanimation spells (Persist-style, back-from-yard-to-play effects).

**Engine pieces:** Big things to reanimate (finishers with ETB), discard/mill to fill the yard, protection for the finisher once it lands.

**Multipliers:** Doubling Season if the finisher makes tokens or counters. Flicker to re-trigger the ETB. Cards that let you reanimate for less mana or from more zones.

**Colors:** BG is standard. Grixis (UBR) adds card selection and removal. Mardu for lifegain protection.

**Failure modes:** Graveyard hate (the whole plan). No finishers in hand *or* yard.

**Mashup with 03 (Flicker-Recursion):** Reanimate a creature with a powerful ETB, then flicker it. Now the ETB fires two or three times. If the reanimated creature is Jadzi/Emeritus-style, the flicker loop starts up.

**Why it fits Madgrimme:** The "one stupid big thing" rule (rule 6) is easier to satisfy when you don't have to cast it fair.

---

## The frontier

Beyond these, real "push the boundaries" archetypes worth trying whenever the pieces show up:

- **Off-color archetype relocations** — take an archetype's usual color pair and rebuild it one color off. Bant tokens was this. Gruul recursion was this. Every archetype has an unusual-colors version that either doesn't work at all or works for surprising reasons.
- **Payoff-as-engine** — decks where the "finisher" is also the engine (the finisher makes more finishers). Slime is already this. What other cards in Standard read "create X copies of me based on state"?
- **Reverse-engineered from a card that shouldn't be constructed** — pick a card that's clearly Limited-only or clearly a joke (Slime Against Humanity, You Line Up the Shot). Build the deck that makes it real. This is how the whole Slime project started.

The tool should reach for this section when the "outside the box" slider is high and the picked card doesn't obviously fit archetypes 01-03. Better to try something that doesn't work and learn than to build another Selesnya tokens pile.
