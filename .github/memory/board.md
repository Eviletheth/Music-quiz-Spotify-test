# Spotify board — updated 2026-11-01

## Objective
DONE: a Spotify version of the complete quiz (open `Musikk quiz host console.html`).
NOW: make it quiz-night ready on a shareable website (GitHub, public), then phones join by QR
to buzz. Order (user, 2026-11-29: shareable + reliable first): F share-ready → H fixes → G/I.

## In progress
- Nothing running. Resumed 2026-11-29 after a 4-week break; nothing changed since 2026-11-02
  (no new files; GitHub history still has only "First upload" from 2026-10-31).
  Pick up with: user's answers on track I (who are "other people"? shared or own songs?
  phones or own quizzes first after the fixes?), H4 (bonus answer screen like regular
  tiles — right?), F3 (did the website play full songs?). Then start H1 via "Build the next
  Planned order (2026-11-29): see "Schedule" below — B1 easy batch (agent) → U1 user checks
  → B2 checker → U2 song fixes → B3 bonus answer screen → U3 live/work → G or I.
  Unsaved on GitHub: board, notes and planner agent file (all of 2026-11-01's planning) —
  commit + Sync.
  Site live: https://eviletheth.github.io/Music-quiz-Spotify-test/ (plain address = 404 until
  F4; the game is at …/Musikk%20quiz%20host%20console.html).

## Schedule (2026-11-29, user has plenty of credit; plan both, then the agent builds)
Before the agent starts: user commits + Syncs the waiting board/notes/agent changes (save point).
- [ ] **B1 Easy batch — build agent, one go, all inside this folder** (the "Build the next step"
  handoff should do ALL of B1, item by item, test each, then stop for the user's checks):
  1. **F4 start page** `index.html` (details in F4 below). Uses quiz-spotify.js +
     spotify-links.js for the sound check: play ~5 s of a known song; Spotify reports the song
     length → ≤ 35 s = "Only 30-second previews", else "Full songs ✓". Must also work by
     double-click. Link to `Musikk quiz host console.html`.
  2. **H1 bonus answer-word button** (details in H1). Find the cause first; also check the
     same buttons on regular tiles and in the builder still jump correctly afterwards.
  3. **H2a Spotify answer-time fixes file** `spotify-times.js` (details in H2a). Facts: song
     times are read per song in quiz-core.js's details parser (`current.times` in
     quizParseDetails, ~line 2504–2525) and handed to every clue from there — apply the fixes
     right after parsing so tiles, bonus, builder and board all get them. The built-in pool
     is parsed when quiz-core.js loads, so `spotify-times.js` must load BEFORE quiz-core.js
     in both the host console and the board. Start it with an example fix commented out.
  4. **README.md** for the GitHub project page — S. Plain English: what it is, the web
     address, "you need your own Spotify login (Premium for full songs)", private parties
     only, how to put the board on a TV. No lyrics, no private info.
  5. Host console's Spotify panel: one line pointing to the start page's sound check.
  Agent checks (VS Code browser = not logged in = previews): start page loads with no errors
  by double-click; sound check says "previews"; Start opens the host console; a bonus song →
  Pause → answer word jumps to ~3 s before the word and returns; one hand-written fix in
  spotify-times.js moves that word in a tile and in the builder; old answer buttons on tiles
  still work. Update the board, then remind the user: test → commit → Sync.
- [ ] **U1 User checks after B1** — F3 + F4 + F5 on the website (Firefox logged in, then a
  private window, then Chrome/Edge); bonus answer button in Firefox. ~15 min.
- [ ] **B2 Checker page — build agent** — H2b (page) then H2c (lyric sheet; first the LRCLIB
  live-fetch check). M + M.
- [ ] **U2 User fixes songs** — H3: the 4 reported songs in the checker → "Copy fixes" →
  paste to the agent → commit → Sync. Then the 13 length-differs songs as time allows.
- [ ] **B3 Bonus answer screen — build agent** — H4. M.
- [ ] **U3 Live/work versions** — F6, user clicks, planner guides. Then F7 if wanted.
- [ ] Then: phones (G) or own quizzes (I) — user decides.
Note: "main code" = this folder's game (host console, board, quiz-core.js). The bonus flaws
(H1, H4) also exist in the main quiz (`Music quiz random`) — fixing them THERE must be done
from that folder's own VS Code window and planner, never from here.

## Next up — H: quiz-night fixes (do first; they show up while playing)
- [ ] H1 BUG: in the bonus round, clicking an answer word plays on from where the song was
  paused instead of jumping to the word (user, 2026-11-01) — S. Find out first whether the
  main game does the same (then it's old) or only the Spotify copy (then it's Spotify's jump).
  Check: bonus song → Pause → click the answer word → hear the word ~3 s in, then it stops
  and goes back to where you paused.
- [ ] H2 "Check answer times" page — looks like the builder, works like the main quiz's lyric
  finder (user, 2026-11-01). Spotify-only fixes; our mp3 times stay. Split in three:
  - [ ] H2a Fix list the game reads — S. New `spotify-times.js` (song + word + new second);
    host console, TV board reveals and builder use it before the old times. Check: write one
    fix by hand (Your Song) → in the game its answer word plays the new moment.
  - [ ] H2b The checker page — M. Opened from a "Check answer times" button in the host
    console (and by double-click). Left: songs grouped by category like the builder, with
    search + "Only songs to check" (the 4 reported + the 13 length-differs) + "Hide ticked".
    Main: the answer word pops up big at its moment while the window plays (3 s before → 4 s
    after, adjustable); ◀ ▶ nudge 0.5 s (Shift = 5 s); "Now!" sets the moment to where the
    song is when you tap; "Move all words in this song" by the same amount; "Looks right" /
    "Not sure"; Next. Keys like the lyric finder: Space play, ← → nudge, A right, R not sure,
    N next. Shows "moved +3.5 s from the mp3 time". No volume slider (Spotify can't — use the
    Windows mixer). Fixes kept in the browser + "Copy fixes" box → paste to Copilot → commit →
    Sync. Check: fix Your Song by ear → copy → after it's added, the game plays it right.
  - [ ] H2c Lyric sheet — M. Timed lyric lines under the player; lines with the answer word
    highlighted and the word itself marked; click a line → plays from it; click the marked
    word → jumps to its estimated spot in the line, then nudge. No search runs — lyrics are
    just looked up. FIRST check (S): can the page fetch them live from the free lyrics service
    (LRCLIB) when opened, asking for the Spotify version's length so line times fit Spotify?
    If not: a lyrics file copied from the main quiz's saved lyrics, kept on the PC only
    (.gitignore). Lyrics are NEVER uploaded to GitHub (copyright, public project).
    Check: Your Song shows its lines, the answer word's lines are lit, a click plays that line.
- [ ] H3 Fix the 4 reported songs with H2: Your Song, Footloose, We Didn't Start the Fire,
  Dai Dai — S. Then the rest of the length-differs list (E6) as time allows. Check: each
  song's answer moment plays the word.
- [ ] H4 Bonus answer screen, like regular tiles — M. After a team gets the bonus answer, the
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
- [ ] F4 Start page (index.html) so the plain address works — S–M. Shows: what it is; step 1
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

## Next up — older
- [ ] E6 Songs whose Spotify version differs in length from our mp3 (answer words may be
  early/late) — check with H2 after H3. Confirmed wrong by the user (2026-11-01): Your Song,
  Footloose, We Didn't Start the Fire, Dai Dai (→ H3). Not yet heard:
  This Is America (245 vs 306 s), Showed Up (205/212), Are You Gonna Be My Girl (215/230),
  Stuck in the Middle (204/209), Free Bird (543/547), Wish You Were Here (304/335), Freaks
  (265/274), Rasputin (266/221), Copacabana (268/245), Anything You Can Do (195/228), Start Me
  Up (214/250), Candle in the Wind (230/250), Come On Eileen (242/287).

## Done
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
