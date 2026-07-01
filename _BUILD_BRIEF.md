# Better Backgammon — Shared Build Brief (read fully before building)

## ⚡ VISUAL PIVOT (supersedes earlier screenshot guidance)
**Do NOT use the app screenshots (`board.png`, `correct*.png`, `mistake*.png`, etc.) anymore.** They read as "AI slop." Instead:
1. **Use the hand-built vector boards** in `./assets/boards/` — clean, correct, themeable SVGs (no phone frame): `board-<theme>-<pos>.svg` where theme ∈ {warm, mono, dark, pastel, blush}, pos ∈ {opening, drill, drill-hl}. (`mono` is elegant line-art; `-hl` rings the two "best move" checkers in lime.) Embed with `<img src="./assets/boards/board-warm-opening.svg" alt="…">` and size via CSS `width`.
2. **CREATE your own additional graphics** in your version's style — this is REQUIRED, not optional: hand-authored inline SVG/CSS for things like a doubling cube, game-type icons (racing arrow, holding anchor, blitz spark, priming wall, back-game, bear-off), a PRAT diagram, a pip-race diagram, decorative point/triangle patterns, checker motifs, illustrations. No stock, no emojis-as-icons. Make them tasteful and specific to your aesthetic.
3. **Faithfully emulate your assigned inspiration cluster's visual language** — read the named analysis file(s) in `../_analysis/` for your cluster and match its typography, color, illustration style, section rhythm. The prior versions were rejected for ignoring the references and looking generic. Taste and fidelity are the bar.

Reusable doubling-cube SVG you may adapt:
```
<svg viewBox="0 0 100 100"><rect x="8" y="8" width="84" height="84" rx="16" fill="none" stroke="currentColor" stroke-width="4"/><text x="50" y="66" font-family="ui-monospace,monospace" font-size="42" font-weight="700" text-anchor="middle" fill="currentColor">64</text></svg>
```
Keep numbers/equities/PR in monospace. Keep the refrain "The dice are luck. The moves aren't." One scarce meaningful accent per section. Everything else in this brief still applies (copy bank, curriculum facts, PR metric, anti-slop rules).

---


You are building ONE self-contained landing page (single .html file, inline `<style>`, no external CSS/JS frameworks, no build step — must open by double-click). Three versions are being built in parallel from this same brief; yours is specified at the bottom of the message that spawned you. Goal: a **"truth well told"** — crafted, honest, interesting; **NOT AI slop**.

## The product (truth to tell)
Better Backgammon (BB) is a **structured 20-module curriculum** that converts the backgammon engines' **rollout truth** into trained human intuition. Every drill is a **real position** with a **computer-verified best move** and an **exact equity cost** for error. It teaches via **named principles** and drills them until recognition is automatic. It is NOT a bot that plays for you, and NOT just a post-game analyzer (XG/GNU already do that) — it's the bridge from engine truth → your intuition. Audience: **serious / competitive players.**

The measurable payoff = **PR (performance rating / error rate)** — the standard eXtreme Gammon metric serious players track. Lower is better (world class ≈ 2–4; strong club ≈ 5–7; intermediate ≈ 8–12). This is BB's quantified-outcome hero number.

## Master refrain (use as verbal spine, repeat 2–4×)
**"The dice are luck. The moves aren't."**

## Design tokens (EXACT — taken from the real app UI)
```
--cream:        #F0EBDD   /* app background */
--cream-2:      #F5F1E6   /* lighter cards */
--wheat:        #D9C9A3   /* board field */
--wheat-dark:   #C9B583   /* alt board triangles */
--orange:       #E0883A   /* board points (primary accent) */
--orange-deep:  #C56E27
--teal:         #2E8C8C   /* alt board-point theme accent */
--ink:          #1E1B18   /* near-black text + black checkers */
--ink-soft:     #4A443B
--muted:        #8A7A5C   /* point numbers, captions */
--line:         #E2DAC8   /* hairlines */
--correct-bg:   #DBE89C   /* correct sheet */
--correct-fg:   #4C6B1F   /* correct check + text */
--lime-ring:    #A8C020   /* highlight ring on correct checkers */
--mistake-bg:   #F5CBB0   /* mistake sheet */
--mistake-fg:   #D8441C   /* red X + wrong-checker rings */
--white-checker:#F2EEE3
```
Rules: ONE scarce meaningful accent per section max. Green = right / equity gained. Red = mistake / equity lost. Orange = brand/board. Keep page chrome calm; let the **board be the vivid object** (Figma/Flighty "neutral frame, vivid product").

## Typography
- Use system font stack for body: `-apple-system, "SF Pro Text", "Inter", system-ui, sans-serif`.
- Headlines: a strong grotesque/geometric — use `"Inter", system-ui, sans-serif` at heavy weights (700–900), tight `letter-spacing:-0.02em`, big sizes. (Direction C may instead use an editorial serif: `Georgia, "Times New Roman", serif` for headlines — see your version brief.)
- **ALL numbers/equities/PR/notation in monospace**: `"SF Mono","JetBrains Mono",ui-monospace,Menlo,monospace`. This is a game of exact equities — mono is the honest voice. Non-negotiable.
- Cap body measure ~62ch. Generous whitespace = the luxury signal. Sections breathe (min ~96px vertical padding on desktop).

## Assets (real product screenshots — in ./assets/, portrait phone shots ~450×920 display)
- `board.png` — clean drill: board + question "Should you slot the low-value 2-point or build for the high-value 4-point?" + Show options / Check / hint
- `selected.png` — a move selected (lime highlight rings on moved checkers)
- `correct.png` — green "Correct" sheet, lime-ringed checkers, Why? / Next drill (teal board variant)
- `mistake.png` — peach "Not quite" sheet, red-ringed wrong checkers, See answer / Try again
- `explanation.png` — the principle/why sheet
- `answer.png` — best-move / equity sheet
- `options.png` — multiple-choice options shown
- `hint.png` — hint state

Present these in a **device frame** you build in CSS (rounded ~44px radius, thin bezel `--ink`, soft shadow) OR floated as cards with soft shadow + ~24px radius (Flighty style). Use `<img>` with width set in CSS; images are retina so they stay crisp. EVERY major claim must sit beside one of these real shots (the copy↔visual law). Never invent a board with wrong checkers; use the provided shots.

## COPY BANK — real curriculum facts (USE THESE; do not invent backgammon claims)
Real named principles (quote verbatim as proof of depth):
- "The 5-point is the most valuable point on the board."
- **PRAT** — the cube framework: **Race, Position, Threats** (run all three before you touch the cube).
- **The 8-9-12 rule** (racing cube): ~8% pip lead = you can double; 9% = center of the doubling window; 12%+ = opponent should pass.
- **Woolsey's Law**: "When you can't tell whether it's a take or a pass — double."
- "Count shots before you leave one." (Of 36 rolls, a direct shot is hit by 11.)
- "The bar-point starts a prime." · "Hit loose when ahead." · "When you run, go far."
- "In a race, pips are everything."

The 20 modules (curriculum spine — Opening → Cube):
Opening Rolls · Slotting · Splitting & Running · Point Making · Reading the Opponent · Pure Racing · Holding Games · Blitzes · Priming Games · Back Games · Endgame Contact · Hitting & Shot-Leaving · Gammon Play · Defensive Play · Bar Play · Cube Basics · Racing Cube · Positional Cube · Advanced Cube · Cube-Aware Play.
Grouped: **Foundations · Game Types · Advanced Decisions · Cube Strategy.**

Real drill question (verbatim): "Should you slot the low-value 2-point or build for the high-value 4-point?"

Equity: express blunder costs as small decimals labelled "equity", realistic range ~0.02–0.20 (e.g. "−0.06 equity"). Best-play markers like "+0.412". Keep mono. Don't overclaim precision beyond 3 decimals.

PR framing (real metric): "Your PR is your error rate — the average equity you throw away per decision. The bots play near 0. Most players live at 8–12. Every drill you clear pulls it down."

### Authentic product voice (from the "What You'll Learn" intro lesson — prefer these real lines)
- **Secondary thesis (very ownable):** "A move that's brilliant in a blitz might be terrible in a holding game." → the skill of **reading the game type**: "Strong players recognize what kind of game they're in and adjust accordingly. Every position tends toward a game type — racing, holding, blitzes, priming, back games, or endgame contact."
- "The best players never stop learning."
- "You'll learn by doing: studying positions, making decisions, and understanding the results."
- Real scale numbers (mono): **"thousands of"** drill positions; **"hundreds of practice positions"** per module.
- "Repetition builds pattern recognition."
- "The lessons are packed with board positions, not walls of text." (justifies the visual-forward design)
- "This isn't a textbook you read once. It's a toolkit — interactive, visual, and built for learning by doing."
- "Follow your curiosity and your weaknesses." · close-friendly: "enjoy getting better at backgammon."
- **Verbatim ladder group descriptions:** Foundations (1–5) = 15 opening rolls + slotting, splitting/running back checkers, point-making priorities, reading opponent's structure. Game Types (6–11), "the heart of the curriculum" = racing, holding, blitzes, priming, back games, endgame contact (recognition, mid-game, end-game). Advanced Decisions (12–15) = hitting & shot-leaving, gammon play, defensive technique, bar-entry. Cube Strategy (16–20) = double/take/pass + position-type cube calculus, gammons/volatility, cube-aware checker play.

## The universal spine (adapt sequencing per version)
Reframe → prove with a **live drill** (real position + the choice + equity delta) → the **rollout moat** (every answer backed by rollouts) → the **20-module ladder** → **PR-drops payoff** → ascending social proof → **skeptic-voiced FAQ** → emotional close repeating the refrain + one CTA.

## Anti-slop checklist (your page will be judged on these)
- [ ] Every claim has an adjacent REAL product shot within one scroll
- [ ] Real curriculum principles + real drill copy; ZERO lorem, zero invented backgammon
- [ ] Refrain appears 2–4×
- [ ] All numbers in monospace
- [ ] One scarce, meaningful accent per section (not a palette salad)
- [ ] Skeptic-voiced FAQ ("Isn't this just XG?", "I already know the theory")
- [ ] Emotion bookends the rational middle; objections near the end
- [ ] Specific > vague everywhere (real module names, real PR ranges, real notation)
- [ ] Generous whitespace; responsive (a sane mobile stack via one @media max-width:820px)
- [ ] Smooth touches only where they help (CSS hover, maybe one scroll-reveal); no heavy JS. A tiny bit of vanilla JS for e.g. a working FAQ accordion or a hover state is fine.

## Deliverable
Write your single HTML file to the exact path given in your version brief. Self-contained, opens offline, references `./assets/*.png`. Make it genuinely beautiful and distinct from the other two versions. When done, return a 3–4 sentence summary of what you built and any judgement calls.
