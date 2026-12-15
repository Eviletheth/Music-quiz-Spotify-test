# Spotify board — updated 2026-11-29

## Objective
DONE: a Spotify version of the complete quiz (open `Musikk quiz host console.html`).
NOW: make it quiz-night ready on a shareable website (GitHub, public), then phones join by QR
to buzz. Order (user, 2026-11-29: shareable + reliable first): F share-ready → H fixes → G/I.

## In progress
- 2026-12-15 L1 (NOT committed — user checks first): English / Norsk on every page (start
  page, host console incl. builder, TV board, answer-time checker). "Language" menu in the
  host console's Board panel (default English), English | Norsk switch at the top of the
  start page; sent to the TV with the game. TV question in Norwegian: "Hvilket land nevnes i
  sangen?" / "Hvilken farge …" / "Hva slags mat …"; categories on the board in Norwegian
  (Mat, Land, Farge …); numbers with comma. Song titles, artists, answers, lyrics, trivia stay
  as written. Verified in VS Code's browser: console run-through in Norsk (start game,
  tile, right/wrong/miss, bonus, example round, builder) — only song content left English;
  TV board question + points + timer in Norsk; start page + checker in Norsk; switching back
  to English restores every page; no page errors. Not checked: rare error messages (custom
  quiz folder parse errors, builder save errors) — partly covered by patterns.
- 2026-12-15 Q1 (NOT committed — user checks first): questions now "Which country is
  mentioned in the song?" ("What" for food/clothing; Bodypart → body part, Swearword →
  swear word, Drugs → drug) on tiles, bonus songs and the example round. Intro: the
  question stands alone, big, for 2 s after the box opens (song loads meanwhile), then
  shrinks into place while the points + countdown slide in; "Title not allowed" pulses as it
  comes in. Song/countdown unchanged: the countdown still starts when Spotify really plays,
  so if Spotify is quick the bar shows up already running. Verified in VS Code's browser
  (all 16 categories' wording, intro frames in Classic + Christmas with a countdown, example
  round, close cleans up), no page errors.
- 2026-12-13 V3f (NOT committed): user saw Record shop + Mixtape red tiles without decor —
  only "missed" had it, red "wrong" tiles were plain. Now both red states get it (broken
  record / torn-off note top), missed fainter, like Christmas. Verified in VS Code's browser.
- 2026-12-13 V3e (NOT committed — user checks first): tears and breaks differ per tile —
  Christmas scraps (strip down one side + corner scrap, sides/corners vary), Christmas paper
  split line when opening, broken-record cracks/piece, Mixtape tear line. Same shape for a
  tile every time (seeded by the tile's position). Verified in VS Code's browser (9 tiles per
  look, all different; rip frame), no page errors.
- 2026-12-13 V3d (NOT committed — user checks first): Record shop missed tiles = broken
  record (jagged piece snapped out, knocked loose) on the faded red. Mixtape: opening now
  tears the note off below its coloured top (tugged twice, rips, flutters away, 0.8 s;
  replaces the pick-up); missed tiles keep only the torn top on the faded red. Verified in
  VS Code's browser (board shots + frozen frames), no page errors.
- 2026-12-13 V3c (NOT committed — user checks first): Christmas red tiles (wrong + missed)
  keep torn scraps of their wrapping paper (+ ribbon) at the left edge and top-right corner,
  fainter when missed. Every look now has an opening on fresh tiles: Record shop = the
  record spins up faster and lifts out of its sleeve (0.95 s); 70s game show = marquee
  lights flash twice, tile flips round (0.75 s); Neon = tube flickers then surges to full
  glow (0.75 s); Mixtape = tape picked up off the pile, straightens, wobbles (0.65 s).
  Verified in VS Code's browser: frames frozen mid-animation for each look; real opens
  reach the clue with nothing left on the tile; no page errors. Classic has none.
- 2026-12-13 V3b (NOT committed — user wants to see it first): one tile style per column in
  Christmas / Record shop / Mixtape (5 styles: Christmas adds purple paper, Record shop an
  olive sleeve, Mixtape a pink band) + Christmas unwrap in stages: wiggle → ribbon rolls in
  (sides, then the long strip up into the bow) → bow + gift tag pop off → paper tears → glow
  → clue (1.1 s, was 0.75). Verified in VS Code's browser (frames of each stage, parts
  removed after, no page errors). Waiting on the user's look, then commit.
- 2026-12-13 V3 four more looks + Christmas presents that unwrap DONE (see Done). Committed +
  pushed by the agent. Waiting on the user's check on the TV. Then U2 / B3.
- 2026-12-13 V1 look switch + V2 Christmas look DONE (see Done). Committed + pushed by the
  agent. Waiting on the user's check on the TV (Firefox, website). Then U2 / B3.
- 2026-12-13 User: login "does not always register", stuck on previews. Solved: Firefox needs
  one click inside the Spotify player per site (see Done, P1). Waiting on the user: commit +
  Sync, then U2 (fix the 4 reported songs) → B3 bonus answer screen.
- Paused 2026-11-30 00:55. Was: U2 — user fixes Your Song, Footloose, We Didn't Start the Fire,
  Dai Dai in check-times.html (Firefox, logged in) → pastes "Copy fixes" → agent writes
  spotify-times.js → commit + Sync. Then B3 bonus answer screen (H4, confirmed).
  Still unanswered by the user: track I questions (who are "other people"? shared or own
  songs? phones or own quizzes first?), H4 (bonus answer screen like regular tiles — right?).
  Site: https://eviletheth.github.io/Music-quiz-Spotify-test/ (plain address opens the start
  page once B1 is synced).

## Schedule (2026-11-29, user has plenty of credit; plan both, then the agent builds)
- [x] Save point before B1: commit "Rest november" (2026-11-29).
- [x] **B1 Easy batch** — done 2026-11-29, verified in VS Code's browser (not logged in):
  1. `index.html` start page: login button, sound check, "Open the host console", TV steps.
     Sound check said "Only 30-second previews" (correct, not logged in), 3 runs in a row OK,
     no page errors; the button opens the host console.
  2. H1 bonus answer button FIXED. Cause: renderClue() stopped every answer moment whenever
     no tile was open — always true in the bonus round (old bug, also in the main quiz).
     Also: bonus Pause / "Start the song over" now end a running answer moment like tiles.
     Check passed: bonus Drive By paused at 0:04.7 → "L.A." played 0:10→0:16, lit on the TV
     board, back to 0:04.7.
  3. `spotify-times.js` + hook in quiz-core.js (quizApplySpotifyTimes). Test fixes (Roxanne
     Red 23.1→15, Drive By L.A. 13→20) moved the tile answer, the builder chip and the bonus;
     other songs untouched; file emptied again (one commented example).
  4. `README.md` for the GitHub project page.
  5. Spotify panel line "Not sure you get full songs? Run the sound check on the start page".
  EXTRA bug found + fixed: Spotify ignores a jump to 0:00, so "Restart clip", "Start the song
  over" and replaying a used song hung on "Starting on Spotify…" (then "Could not play").
  quiz-spotify.js now uses Spotify's own "play from the start" for jumps under 0.5 s. Check
  passed: tile restart back to 0:00 with countdown in step; bonus restart plays.
  Regression run: fresh tile countdown in step, example round, TV board page — no errors.
- [x] **U1 User checks after B1** — done 2026-11-30 (user: "all works good").
- [x] **B2 Checker page** — done 2026-11-30, verified in VS Code's browser (not logged in):
  `check-times.html` + "Check answer times" button in the host console's top bar (opens it
  in its own tab). Loads with no errors; 60 words in "Only songs to check" (4 reported + 13
  length-differs, flagged); Drive By L.A.: window 0:10→0:17, word pops at 0:13.0, lyric lines
  follow along, stops by itself; Enter = Now! set 0:13.5 while playing; ←/→ (+Shift) nudge;
  "Move this song's other 2 words by +5.5 s"; "Back to the mp3 time"; clicking the marked
  "L.A." in the lyrics set 0:13.4 and played it; A = looks right → ✓ + next; "Copy fixes"
  made a whole new spotify-times.js; pasted into the file → the game used it (City tile +
  bonus) and the checker said "No moved words waiting"; file emptied again afterwards.
  Lyrics: lrclib.net looked up live (works from file://), nothing stored; the version whose
  length matches Spotify's is picked once Spotify reports the length (switchable by hand).
- [ ] **U2 User fixes songs** — H3: the 4 reported songs in the checker → "Copy fixes" →
  paste to the agent → commit → Sync. Then the 13 length-differs songs as time allows.
- [ ] **B3 Bonus answer screen — build agent** — H4. M.
- [ ] **U3 Live/work versions** — F6, user clicks, planner guides. Then F7 if wanted.
- [ ] Then: phones (G) or own quizzes (I) — user decides.
Note: "main code" = this folder's game (host console, board, quiz-core.js). The bonus flaws
(H1, H4) also exist in the main quiz (`Music quiz random`) — fixing them THERE must be done
from that folder's own VS Code window and planner, never from here. H1's fix for the main quiz
(one line): in renderClue(), the first `endPreview(false)` (when no tile is open) must only
run when no bonus song is open — `if (quizBonusOpen(state) === null) endPreview(false);`.

## Next up — H: quiz-night fixes (do first; they show up while playing)
- [x] H1 BUG: bonus answer word played on instead of jumping — FIXED 2026-11-29 (B1).
- [x] H2 "Check answer times" page — DONE 2026-11-30 (B1 + B2), see Schedule:
  - [x] H2a Fix list the game reads — DONE 2026-11-29 (B1): `spotify-times.js`.
  - [x] H2b The checker page `check-times.html` — DONE 2026-11-30 (B2).
  - [x] H2c Lyric sheet (lrclib.net, live) — DONE 2026-11-30 (B2).
- [ ] H3 Fix the 4 reported songs with H2: Your Song, Footloose, We Didn't Start the Fire,
  Dai Dai — S. Then the rest of the length-differs list (E6) as time allows. Check: each
  song's answer moment plays the word.
- [ ] H4 Bonus answer screen, like regular tiles (CONFIRMED by the user 2026-11-30) — M. After a team gets the bonus answer, the
  TV shows the answer screen with song title + artist covered; +A / +S give the extra points
  and uncover them (keys too). Today the bonus only has +N / −N per team and no TV answer
  screen (same in the main game — it was never there). Check: bonus song → team gets it →
  TV answer screen → +A uncovers the artist on the TV and adds 1 point.

## Next up — F: share-ready website (user, 2026-11-29: "up and running reliably from a
## place I can share") — do F first now, H fixes right after
- [x] F1 Install Git for Windows + name/hidden email — done 2026-10-31.
- [x] F2 Folder on GitHub (test pages kept out by .gitignore) — done 2026-10-31.
- [ ] F3 Full-song check on the website — S, user only. Firefox, logged in to Spotify, open
  …/Musikk%20quiz%20host%20console.html, open a tile. Check: full song (no "Preview" tag in
  the corner player), countdown in step, "Open board window" opens the TV board.
- [x] F3 Full-song check on the website — passed 2026-11-30 (user, U1).
- [x] F4 Start page (index.html) — built 2026-11-29 (B1), passed on the website 2026-11-30 (U1):
  "Log in to Spotify" (button opens open.spotify.com in a new tab, Premium = full songs);
  step 2 "Sound check" (plays a few seconds, then says "Full songs ✓" or "Only 30-second
  previews — log in, then reload"); step 3 "Start the quiz" (opens the host console) + how to
  put the board on the TV. Also the first round of the routine (ask → test by double-click →
  commit → Sync). Check: plain address opens the start page; sound check says "Full songs"
  when logged in and "previews" in a private window.
- [ ] F5 Other browsers — S, user only. Same check in Chrome and Edge (friends may not use
  Firefox). Safari (Mac/iPhone) probably previews only — note it on the start page if so.
- [ ] F6 Safe updates: a "live" version friends use + a "work" version for changes — S–M.
  Website publishes from a branch called `live`; work happens on `main`; when a change is
  tested, the user moves it to `live` with one click in VS Code. Teaches GitHub branches.
  Check: a test change on main does NOT show on the website until moved to live.
- [ ] F7 (optional) Shorter address: rename the GitHub project (e.g. `musikkquiz` →
  eviletheth.github.io/musikkquiz/). Free; old address stops working. Own domain = paid → no.

## Next up — G: phones via QR (L in total; prove the link first; after H + F)
- [x] G0 What phones do first: join a team + buzz (user, 2026-10-31). Link type: try a direct
  link first, a free online relay service only if that fails (decided by G1's result).
- [ ] G1 Link test page, like the C test was for Spotify — S–M. Host page shows a QR; phone
  scans, taps a button, host sees "Phone 1 pressed" in under half a second. Check on home Wi-Fi
  AND on mobile data, two phones at once. Verdict: build on it, or switch link type.
- [ ] G2 Join by QR — M. TV board shows a QR; phone opens, picks a team, types a name; host
  console lists phones per team. Check: 2 phones join different teams, names show on host.
- [ ] G3 Buzzer — M. Free-for-all + bonus: phones show a big BUZZ; first buzz lights up on TV
  and host; host still gives the points as today. Check: two phones press, the right one wins.
- [ ] G4 Phones show score + whose turn — S. Check: host gives points → phones update.
- [ ] G5 Party test with 3+ phones — S. Check: a full board played, nobody drops out.

## Next up — I: own quizzes for other hosts (BEING DECIDED — user raised it 2026-11-01)
Idea: other people make their own boards and sessions and add their own songs, without the
user's help. Size L in total. Open questions to the user: who are "other people" (friends
hosting their own nights / guests at the party / anyone online)? Shared song library or each
host's own? Priority vs phones (G)?
Facts that shape it: the website is pages only (no place to save anyone's work online); each
host needs their own Spotify login in their browser (Premium for full songs); no Spotify
developer API, so a new song = paste a Spotify link + type title/artist/answer words + find
the moments by ear (the H2 checker). The builder already makes boards + sessions, but saves
only to files on this PC (or copy boxes).
Options:
- A (recommended first, M–L): everything in the host's browser + share as a quiz file. The
  built-in 272 songs are the starting library; "My songs" (paste link + answers + checker);
  builder saves boards/sessions in the browser; Export / Import a quiz file to back up or
  give to a friend. No accounts, no server, works on GitHub Pages.
- B (M): shared library via GitHub — people send songs/boards as a GitHub form, the user
  approves them into the built-in list. Needs a GitHub account per contributor; the user
  still approves (not "without me").
- C (L–XL): online database with logins (a free service) — saved quizzes, one shared song
  library, could also carry the phone link. Accounts, privacy, clean-up of bad songs, rules.
Sketch for A: I1 quiz file format + Export/Import → I2 builder saves in the browser →
I3 "Add a song" (Spotify link → plays; title/artist/answers typed; moments via checker) →
I4 start page: "Play the built-in quiz" / "Make your own" / "Open a quiz file".
Note: build H2 (checker) so it can later double as the "Add a song" moment finder.

## Next up — V: look (BEING DECIDED — user asked 2026-12-13 for options so it doesn't look
## "default vibe-coded")
Today: navy/blue gradients + gold, Segoe UI system font, rounded cards with soft glows —
the classic generated look. Guests only see the TV board (and the start page when shared).
Options given:
- V1 One clear theme + own font (S–M): pick an idea (record shop / 70s TV game show / neon
  LED scoreboard / mixtape), one free font bundled in the folder (must work by double-click,
  OFL licence = fine in a public project), new colours. Board + start page; host console
  only gets the colours.
- V2 TV-show moments on the board (M): tile flips open, answer reveal "stamps" in, scores
  count up, countdown as a ring/bar, a "Time!" moment, turn change slides.
- V3 Full redesign incl. host console (L): payoff S (only the host sees it).
- Quick tells to remove (S, with any option): system font, gradient-on-gradient, the same
  round corners everywhere, ▶ arrows, no logo/favicon.
Recommended: V1 + V2 on the TV board, start page follows; host console colours only.
DECIDED (user, 2026-12-13): new look on the TV board + start page ONLY, with several looks to
choose from, incl. a CHRISTMAS one (seasonal, wanted now).
Plan:
- [x] V1 Look switch — DONE 2026-12-13 (see Done).
- [x] V2 Christmas look — DONE 2026-12-13 (see Done).
- [x] V3 Year-round looks — DONE 2026-12-13: user said "add in some of the others" → all four
  built (Record shop, 70s game show, Neon scoreboard, Mixtape) + Christmas presents unwrap.
- [ ] V4 TV-show moments for all looks — M. Tile flips open, answer stamps in, scores count
  up, countdown ring/bar + "Time!", turn change slides.
- Quick tells (S) go in V1: logo wordmark, tab icon, no ▶ arrows.
Order suggested: V1 + V2 now (before Christmas), then U2 / B3, then V4.
Waiting on: party date.

## Next up — older
- [ ] E6 Songs whose Spotify version differs in length from our mp3 (answer words may be
  early/late) — check with H2 after H3. Confirmed wrong by the user (2026-11-01): Your Song,
  Footloose, We Didn't Start the Fire, Dai Dai (→ H3). Not yet heard:
  This Is America (245 vs 306 s), Showed Up (205/212), Are You Gonna Be My Girl (215/230),
  Stuck in the Middle (204/209), Free Bird (543/547), Wish You Were Here (304/335), Freaks
  (265/274), Rasputin (266/221), Copacabana (268/245), Anything You Can Do (195/228), Start Me
  Up (214/250), Candle in the Wind (230/250), Come On Eileen (242/287).

## Done
- [x] 2026-12-13 V3 More looks + unwrapping presents — host console menu now has 6 looks.
  Record shop (warm black, tiles = records in coloured sleeves with the points on the label,
  cream divider-card categories, Bebas Neue), 70s game show (brown sunburst, mustard
  categories, striped tiles, Shrikhand), Neon scoreboard (black grid, pink-glow tiles,
  turquoise Orbitron numbers), Mixtape (dark desk, ruled cassette labels with colour bands,
  slightly crooked, masking-tape categories, Permanent Marker). Christmas: every tile its own
  present (4 papers: green, blue with dots, gold, striped green; ribbon cross + bow; points
  on a cream gift tag; no red paper since red = wrong); opening one wiggles it, the paper
  tears in two and flies off, the box glows, then the question grows out (~0.75 s extra);
  done tiles = empty dark boxes. Snow + unwrap now also run when Windows "animation effects"
  are off (this PC has them off — unwrap was skipped at first). Verified in VS Code's
  browser: unwrap captured mid-animation, clue opens after, closes cleanly (no leftover
  classes); all 4 new looks on the board with done/missed/wrong/open-to-all tiles; clue box
  in Neon + 70s; start page in all 4 (fixed Mixtape heading sitting beside its button); host
  console menu lists all 6; no page errors. Fonts in fonts/ with licences (3× OFL, 1× Apache).
- [x] 2026-12-13 V1 + V2 Looks — "Look on the TV" menu in the host console's Board panel
  (Classic / Christmas); sent with every update (commit() sets state.look) + remembered in the
  browser (start page). Christmas: night-green sky + light snow behind the board (canvas,
  ~30 fps, ≤110 flakes; moves even with "reduce motion" since V3), red category banners + titles in Mountains
  of Christmas (fonts/, Apache 2.0, licence included), tiles = green presents with a gold
  ribbon, ★ marks the team up, red velvet clue box, candy-cane countdown; free tiles stay
  green but lit/glowing; wrong red, done dark. Start page follows. Verified in VS Code's
  browser: menu saves + sends the look; board switches both ways within a second; all tile
  states distinct; clue box + candy cane; start page; no page errors. Save point before:
  775a627. Not yet seen on a real TV (user check).
- [x] 2026-12-13 P1 "Only previews" help — verified in VS Code's browser (not logged in, no
  DRM): sound check now says WHY (login not reaching the player, or protected music blocked)
  and lists browser-specific steps. Host console + checker show a red "only 30-second
  previews" warning above the Spotify player whenever a song comes as a preview (tested:
  appears on the first clip, hidden before). README has the Firefox tip.
  User found the real Firefox fix (website): clicking "Get Premium" inside the player →
  full songs (Firefox's 30-day opener exception). Firefox steps + the red warning now lead
  with "click the song's name / Get Spotify in the player, click once in the Spotify tab,
  reload"; ETP-off is the fallback. Firefox wording checked with a faked Firefox browser.
- [x] 2026-10-31 Old test pages kept on the PC, out of GitHub (.gitignore). Planner agent
  file updated to the new goal (website + phones) + the GitHub routine (user OK, 2026-11-01).
- [x] 2026-10-27 E4 User tested the Spotify game in Firefox, logged in: "works great". No songs
  reported wrong yet.
- [x] 2026-10-27 Volume control asked for: not possible (Spotify embed has no volume command,
  see project.md). User chose a tip in the host console's Spotify panel instead (added).
- [x] 2026-10-27 E5 Kygo jo + Dai Dai: links from the user, checked on Spotify. Kygo jo = Kygo
  Remix 153 s (= our mp3). Dai Dai 223 s vs mp3 212 s → added to E6 list. All 272 linked.
- [x] 2026-10-27 E1 Spotify links: all 272 songs (270 found here, 2 pasted by user) + example round (Blue radio edit) in
  `spotify-links.js`. Each checked on its Spotify page (title + artist), version closest to our
  mp3 length. Sources: saved Sept results (user OK), Wikidata, starter board, web search
  (background helper). Scratch: session `files\` (pick.py, gen_links.py, picks.json).
- [x] 2026-10-27 Host sees "Spotify: Artist - Song" under the countdown + "(Spotify)" in the
  title (user asked for proof it plays from Spotify). Bonus round + example round tested: play,
  countdown held until sound, stops at 10.0 s.
- [x] 2026-10-27 E3 Sound from Spotify in the copied game — verified in VS Code's browser
  (previews): countdown waits for the sound and stays in step, stops at "Time"; missing link
  → "Could not play", countdown runs; answer preview + builder preview jump and stop right;
  TV board mirrors. (Bonus + example round tested later the same day, see above.)
- [x] 2026-10-27 E2 Complete game copied (host console, TV board, quiz-core.js); own saved-game
  key + board channel so it never mixes with the main quiz. Loads with no errors.
- [x] 2026-10-26 D2–D3 `spotify quiz.html` works — user, Firefox, logged in: the tiles and
  answers checked were all right (not all 25 checked yet). Also verified in VS Code's browser:
  clip → "Loading…" 1.1 s → countdown → "Time!"; Reveal + answer buttons; used tile greys out.
- [x] 2026-10-26 D1 25 Spotify links found and checked: each link's Spotify page shows the right
  title + artist; where several versions exist, the original album one was picked.
- [x] 2026-10-26 C5 Verdict: BUILD ON IT (user). Spotify embed works for the quiz.
- [x] 2026-10-26 C2–C4 passed — user, Firefox, logged in, double-clicked page: all three
  clips start at the set second (a ~0.1 s blip of the song's start before it jumps), countdown
  in step and stops at 0, Mambo "Trumpet" heard inside the answer window.
- [x] 2026-10-26 C1 `spotify test.html` opened as a file (file://) shows the Spotify player —
  verified in VS Code's browser and by user in Firefox (double-click).
- [x] 2026-10-26 Folder + planner agent + memory set up from the main quiz's planner chat.

## Parking lot
- Phones: typing answers, own board view on the phone, online saving of games — after G5.
- Hitster-style game mode — after G5.

## Watchlist
- Separation: nothing may be written into `Music quiz random`. Never open its files in tabs here.
- Known: ~0.1 s blip of the song's opening before the jump (only matters when not starting at 0).
- Answer times are from our mp3s; Spotify's version may differ per song (Mambo matched).
- Website = every file is downloadable by anyone with the address, answers included (true for a
  private GitHub project too). A public GitHub project also shows the memory notes + history.
- Shared website: every push to the publishing branch goes live in ~1 min for everyone with the
  address — a broken change breaks friends' quiz nights (→ F6 live/work branches).
- Unverified: full songs in Chrome/Edge; Safari likely blocks the Spotify login inside the
  embed (previews only). Each host needs their own Spotify login (Premium for full songs).
- Phones can't open double-clicked pages: phone features can only be tested on the website.
  Host + board must keep working by double-click (phones then just don't join).
- Spotify stays on the host computer only; phones never play sound or log in.
- Lyrics are copyrighted: never commit lyric text (lyrics files, lyric lines in notes/board)
  to the public GitHub project. Fetch live, or keep a local file listed in .gitignore.
- If other people host with it (track I): same Spotify rules apply to them — private,
  non-commercial use, their own Spotify login; the site must not hand out any Spotify login.
