# Spotify test — project facts

Durable facts. Read before doing anything; append new facts when you learn something that
would save the next session time. Keep it short. Started 2026-10-26 from the main quiz's
planner chat.

## What this folder is
- A SEPARATE test: can a music-quiz clip play from the host's Spotify at the right second,
  with the countdown in step with the actual sound? Option "C" of the main quiz's
  "BIG PROJECT" (Hitster-like idea). If it works, it may later grow into a Spotify version
  of the quiz. If not, it gets dropped.
- Home: `C:\Users\daevi\Documents\Code\Music quiz Spotify test\`. Opened in its OWN VS Code
  window.

## The main quiz (read-only from here)
- Lives in `C:\Users\daevi\Documents\Code\Music quiz random\` (its own memory in
  `.github\memory\`). Full backup: `C:\Users\daevi\Documents\backup\Music quiz random 2026-10-26\`.
- NEVER write, copy over, move or link into the main quiz folder from here. Reading a file
  with a tool for a fact is OK; never open its files in editor tabs in this window.
  Why: on 2026-10-26 stale editor tabs saved September versions over 3 game files (rescued).
- Party music quiz, Norwegian content, English UI. Works by double-clicking HTML (file://),
  no build step, no framework, no server for play. 5×5 board, rows = 1–5 points. Clips:
  10 s for 1–2 point tiles, 20 s for 3–5. Teams take turns; answers revealed on a TV board.
- `music\quiz list.txt` line: `Artist - Song = Answer, Answer #tier @clipStart +tags`.
  ~450 song lines (songs repeat across categories), 13 categories + a BONUS section. Big
  ones: Food, Country, Colour, Bodypart, Animal, City, Number, Drink, Car, Name. Instrument
  is exactly one full column (tiers 1–5, Mambo No. 5 = #5).
- `music\song details.txt`: block per "Artist - Song" with `times: Word(sec)` = where the
  answer word is sung, in seconds from the start of OUR mp3 file (not Spotify's version).
- Example answer time to test with: Lou Bega - Mambo No. 5 (A Little Bit of...) = Trumpet,
  at 151.3 s in our mp3 (song details.txt; an earlier note said 150.7 — wrong, but both fit).
- Our mp3s can differ from Spotify's versions (remixes, remasters, radio edits), so answer
  times may need re-checking against Spotify. Known example: Old Town Road file is the 2:37
  Billy Ray Cyrus remix.

## Spotify facts
- User has Spotify Premium. Default browser: Firefox.
- RULE (user, 2026-10-26): do NOT use Spotify's developer Web API / developer app. User checked
  the rules: fine for private parties, not for official bar quiz nights.
  → Use Spotify's ordinary embedded player (open.spotify.com/embed, with its iFrame API).
- Believed, NOT verified (check in the test): the embed plays full songs only when logged in
  to Spotify in the same browser, else 30-second previews; it may not work from a
  double-clicked page (fallback: a small launcher .bat like the main quiz's builder);
  its position updates may be coarse (timer could lag ~0.5 s).
- Verified 2026-10-26 (user, Firefox): full songs play; jumping to a second works, with a
  ~0.1 s blip of the song's opening first. Mambo "Trumpet" at 150.7 s fits Spotify's version.
- Verified 2026-10-26 (user, Firefox, double-clicked page): logging in at open.spotify.com in
  another tab works — the test page just has to be reopened afterwards. One-time login.
- Verified 2026-10-26 (VS Code browser, not logged in): embed + iFrame API load fine from
  file://. Not logged in = "Preview" tag, duration 29.7 s; seeking past it just ends the
  preview (page now says so). Sound ~1.1 s after click. Positions arrive as ~whole seconds
  (wanted 0:05, first report 0:06), so the countdown follows Spotify's position, not a clock.
- Track IDs (checked via open.spotify.com/oembed, public, no developer app): Karma Chameleon
  6FN3UFrBFYQSTxhXa4tId3, Lose Yourself (Eminem) 7MJQ9Nfxzh8LPZ9e9u68Fq, Mambo No. 5
  5lA6mFOvaiienokVbTZEQx. Clip starts in the page (50/60/30 s) are picked by us, not the
  main quiz's @clipStart — editable on the page.
- Finding song links (2026-10-26): web search per song, then verify by fetching
  open.spotify.com/track/<id> — its <title> gives song + artist, `music:duration` the length.
  Search answers are often wrong IDs (other songs) → always verify. Dead ends: song.link API
  (401, public access closed), scripted Bing/DuckDuckGo results (junk).
- Links done 2026-10-27: all 272 in `spotify-links.js` (Kygo jo + Dai Dai pasted by user). Wikidata
  SPARQL (P2207 = Spotify track ID, by English label) gave many IDs in one go. Our mp3 lengths
  are in main quiz `tools\.cache\dur-<mp3 name>.json`. Spotify pages: fetch max ~2 at a time
  or some fail. Agent scratch scripts: session folder `files\` (collect/wikidata/pick/gen_links).
- Gotcha: piping text with — · → into python from PowerShell turns them into "?" — write a
  .py file or use the edit tool for memory files.
- `spotify quiz.html` = the Spotify quiz board (starter, 25 songs) — WORKS (user, Firefox,
  2026-10-26; spot-checked, not all 25 heard). Songs, links and answer
  times are in the BOARD list at the top of its script. Clips play from 0:00 (like the main
  quiz); answers play 3 s before → 4 s after. Spotify player is covered (it shows the song
  name); click the cover to show it.
## GitHub (2026-10-31)
- Git for Windows installed at `C:\Program Files\Git`. VS Code signed in to GitHub.
- GitHub user: Eviletheth. Git name/email set in `C:\Users\daevi\.gitconfig` (2026-10-31):
  Eviletheth / 208350097+Eviletheth@users.noreply.github.com (hidden address, public project).
- Project on GitHub: https://github.com/Eviletheth/Music-quiz-Spotify-test (public).
  Website (GitHub Pages, live 2026-10-31): https://eviletheth.github.io/Music-quiz-Spotify-test/
  — the game: add `Musikk%20quiz%20host%20console.html`. The plain address needs an index.html.
- Gotcha (2026-11-29): pressing Commit with an EMPTY message box makes VS Code open a
  "COMMIT_EDITMSG" tab and wait ("just working") until that tab is filled in, saved and
  closed. Always type a message (or press ✨) before Commit. Remote is named `Origin`.
- GitHub Pages sends files with `Cache-Control: max-age=600`: after Sync the site can show the
  OLD version for up to ~10 min in a browser that opened it before → Ctrl+Shift+R (hard
  reload). Check what's live: fetch the file from the github.io address and look for new text.
- The old test pages stay on the PC but are kept out of GitHub with a `.gitignore` list.

## The Spotify game (copy of the complete main game, 2026-10-27)
- Files: `Musikk quiz host console.html`, `Musikk quiz board.html`, `quiz-core.js` = copies of
  the main quiz (2026-10-27) with small, marked changes ("Spotify copy" comments), plus
  `quiz-spotify.js` and `spotify-links.js` (new). Same features: teams, turns, keys, bonus,
  trivia, example round, presets/sessions, builder.
- `quiz-spotify.js`: quizSpotifyPlayer(box) = stand-in for the <audio> element (src, play,
  pause, currentTime, events) that plays through Spotify's embed. The game still asks for mp3
  paths; `spotify-links.js` (rows ["Artist - Song", mp3 path, track id]) maps them to Spotify.
  Extra event 'playing' = sound really started at the wanted spot.
- Spotify ignores `controller.seek(0)` (verified 2026-11-29: position never came back to 0).
  quiz-spotify.js seekNow uses `controller.playFromStart()` for targets under 0.5 s. The iFrame
  API also has playFromStart / restart / togglePlay / resume / pause / loadUri.
- `spotify-times.js` (QUIZ_SPOTIFY_TIMES: {"Artist - Song": {"word": seconds}}) is applied in
  quiz-core.js's quizParseDetails (quizApplySpotifyTimes) — must load BEFORE quiz-core.js
  (host console + board do). Verified: moves tile, bonus and builder answer moments.
- `index.html` = start page (Spotify login link, sound check, "Open the host console", TV
  steps). Sound check: quizSpotifyPlayer plays the Eiffel 65 row ~4 s; Spotify's reported
  length ≤ 35 s = previews. Loads spotify-links.js + quiz-spotify.js only (no quiz-core).
- `README.md` = the GitHub project page text (no lyrics, no private info).
- Old bug, also in the main quiz: renderClue() called endPreview(false) whenever no tile was
  open, which killed every bonus answer moment. Fixed here 2026-11-29 (skip while a bonus
  song is open); the main quiz still has it.
- Test-browser quirk: Playwright's page.click can time out on these pages ("not stable",
  the Spotify iframe keeps loading) — click via page.evaluate(() => el.click()) instead.
- `check-times.html` (2026-11-30): answer-time checker. Reads quiz-core.js's built-in details
  (quizParseDetails → song.times, `.mp3` = original time when spotify-times.js moved it) and
  QUIZ_DEFAULT_POOL for the category groups. Its own quizSpotifyPlayer (box bottom right).
  Browser storage: `musikkQuizSpotify_timeChecks` {fixes: {"songKey|wordKey": sec},
  verdicts: {...: 'ok'|'unsure'}} + `musikkQuizSpotify_checkWindow`. "Copy fixes" writes the
  whole spotify-times.js (file entries + browser fixes; entries equal to the mp3 time are
  dropped). REPORTED / LENGTH_DIFFERS song lists are at the top of its script.
- Lyrics: lrclib.net `/api/search?track_name&artist_name` (fallback `q=`) works from file://
  (CORS ok, checked 2026-11-30); results carry `duration` + `syncedLyrics` ("[mm:ss.xx] line").
  Fetched live, kept only in memory — never stored (copyright, public project).
- Timers in pages: requestAnimationFrame stops in background tabs (the test browser's tabs
  are "hidden") — use setInterval for playback tracking.
- Host console changes: player = quizSpotifyPlayer('spotifyBox') (small fixed player, bottom
  right, host screen only); builderAudio = same player; countdown is held until 'playing'
  (holdCountdownForSound in playClip); "Quiz folder" panel → "Spotify" panel (folder picker,
  sound-on-board and volume leveling hidden); audioState() forces sound on the console.
- quiz-core.js changes: own storage key / channel names (`musikkQuizSpotify…`) so it never
  mixes with the main quiz; quizCreateVolumeLeveler is a do-nothing stub. Board window
  names `spotifyQuizBoard` / `spotifyQuizConsole`.
- Builder "save" can't write anything when double-clicked (shows copy boxes) — and there is
  no server here, so nothing can reach the main quiz's files.
- Verified 2026-10-27 in VS Code's browser (not logged in, 30-s previews): game loads with no
  errors; tile → "Starting on Spotify…" → countdown starts with the sound (~0.8 s) and stays in
  step, music stops at "Time"; song without link → "Could not play … play the song yourself",
  countdown runs; answer-word preview (play) and builder chip preview jump and stop right;
  TV board mirrors the console.
- Host sees "Spotify: Artist - Song" under the countdown (quizSpotifyLabel, used by clipForKey)
  and "(Spotify)" in the page title — user was confused by the old mp3-path label (2026-10-27).
- Full song vs preview (read from Spotify's embed code, 2026-12-13): the embed page is
  rendered with `session.isAnonymous` from the cookies sent with the iframe request (read ONCE
  when the player loads → reload after logging in). Anonymous, mobile or Safari → PREVIEW.
  Logged in → FULL only if its DRM check (EME/Widevine player create) succeeds, else PREVIEW.
  The embed never asks for Storage Access. So previews come from: (1) Firefox Total Cookie
  Protection hiding the open.spotify.com login from the iframe. FIX THAT WORKED (user,
  2026-12-13, website): click "Get Premium"/"Get Spotify" (or the song name) INSIDE the embed →
  Spotify opens in a new window/app → full songs. This is Firefox's documented "opener
  heuristic" (MDN Storage Access Policy): a popup opened from the iframe + user interaction
  grants that third party storage access on this top-level site for 30 days, renewed on each
  use. Per site: file:// and the github.io website need it separately (why the file worked
  and the website didn't). Switching off Enhanced Tracking Protection for the site is the
  fallback (Mozilla advice, not verified by the user). Chrome/Edge: third-party cookies
  blocked or private windows; (2) DRM disabled ("Play DRM-controlled
  content"); (3) not Premium. quiz-spotify.js: quizSpotifyDrmCheck (widevine probe),
  quizSpotifyPreviewSteps (browser steps), media.isPreview (duration ≤ 35 s), and a red
  preview warning above the player (quizSpotifyPlayer(box, {previewNote:false}) turns it off).
- Looks (2026-12-13): `quiz-looks.js` (QUIZ_LOOKS list, quizLookSaved/Save/Apply, snow
  canvas #quizSnow) + `looks.css` (rules under html[data-look="…"] .tv-board / .start-page).
  Host console: #lookSelect in the Board panel; commit() always sets state.look; host console
  itself never changes look. Board: quizLookApply(state.look || saved) in render(). Browser
  storage key `musikkQuizSpotify_look`. To add a look: add to QUIZ_LOOKS + a block in
  looks.css; keep tile-state meanings (green = open to all, red = wrong, dark = done) — so no
  red "unopened" tiles in any look. Look ids: classic, christmas, records, gameshow, neon,
  mixtape. Tile openings: QUIZ_LOOKS entries carry open {ms, parts, points}; board
  zoomClueFrom() → tileOpening()/startOpening() adds .opening + span.look-part per part
  (the `points` part gets the number) + overlay .open-wait for open.ms before zooming, only
  on plain tiles; endOpening() removes them; closeClue cancels. Christmas paper halves = the
  tile's ::before/::after (wrong/missed tiles use them for torn scraps). Test frames: call
  startOpening() in the page, pause document.getAnimations() at a time, screenshot (real-time
  screenshots of the hidden test tab take ~1 s each). paintDemo only resets the demo tile's
  text when it changes (else it wipes the parts). Per-tile tear/break shapes:
  quiz-looks.js quizTearShapes(seed) → custom properties (--tear-side/-corner, --rip-left/
  -right, --tear-top/-body, --break-disc/-shard, --shard-move) set by quizApplyTears() in
  buildBoard (seed = tile key) and on the demo tile; looks.css uses var(--x, fixed fallback).
- Board question text (2026-12-15): setQuestion(category) in the board builds "Which/What
  <word> is mentioned in the song?" (QUESTION_WORDS renames, QUESTION_WHAT = mass nouns).
  Intro: beginIntro() copies the question into #clueIntro (big, absolute over the box) and
  adds .intro (hides .clue-inner); zoomClueFrom/openBonus schedule endIntro after
  (550 +) INTRO_MS 2000; endIntro shrinks #clueIntro onto #clueQuestion (FLIP) and adds
  .intro-out (points + timer slide in); cancelIntro on close and in paintTriviaBox.
  Category names in the built-in pool: Food, Country, Colour, Bodypart, Animal, City, Number,
  Drink, Car, Name, Instrument, Drugs, Company, Swearword, Clothing, Band.
- Language (2026-12-15): `quiz-lang.js` loaded by every page. Pages stay written in English;
  in Norsk a MutationObserver swaps every text node + title/placeholder/aria-label (and
  alert/confirm/prompt) through QUIZ_NO (exact, whitespace-collapsed) and QUIZ_NO_PATTERNS
  (regex → function, may return null to pass); no match → split on " · ", " — ", ". " and
  translate pieces. Remembers each node's English, so switching back works. Skip with
  translate="no" (song/artist spans, reveal values, answer words). Find leftovers: set
  quizT.misses = new Set() and run in Norsk. State: state.lang (commit()), storage key
  `musikkQuizSpotify_lang`. Board question: quizQuestionParts(category) (QUIZ_QUESTION_NO has
  gender: Hvilket land / Hvilken farge / Hva slags mat; unknown → "Hva slags"). Code that
  compares its own text must compare quizT(...) too (host console 'Starting on Spotify…').
- Test browser: a fresh browser profile has no saved game — open the host console and run
  commit() in it once, then the board can be driven with QuizSync.write(). Node is not
  installed on this PC. Animations ignore "reduce motion"
  on purpose: this PC reports it (Windows animation effects off), so respecting it hid them.
  Tile variety: one style per column via tile data-col (= column % 5, set in buildBoard);
  user found per-tile variety cluttered (2026-12-13).
  Board CSS gotcha: base .tile rules must use :not(.wrong/.done/.missed/.free/.empty) or they
  out-rank the state rules. The board re-reads the saved game every 150 ms — to test states,
  QuizSync.write() a changed copy (render() alone gets overwritten).
- Volume (checked 2026-10-27): NOT possible from the page. Spotify's embed commands are only
  play_from_start/play/pause/resume/toggle/seek/load_complete_ack/fullscreen (iframe API +
  embed scripts searched); no volume slider in the embed; cross-origin iframe audio can't be
  turned down by our page. Use Windows volume / volume mixer (Firefox slider) instead.
- To refresh songs/boards from the main quiz later: re-copy quiz-core.js's built-in pool
  (QUIZ_DEFAULT_POOL_TEXT / QUIZ_DEFAULT_DETAILS_TEXT) and redo the marked changes, or
  diff the files — never edit the main quiz.
- Bonus round (checked 2026-11-01, same in the main game — renderBonusPanel/bonusRight/
  bonusWrong identical): host panel shows song + artist + answer line, host-set points
  (bonusPointsUp/Down), per-team +N / −N, "Nobody got it". NO TV answer screen and NO +A/+S
  (regular tiles have both: state.reveal + awardExtra; board paintRevealBox). Answer words
  are buttons (renderAnswerLine → playAnswerMoment, shared with tiles), usable only while the
  song is paused (updateAnswerJumpState).
- Answer times: `times:` in the built-in details are positions in OUR mp3s. Spotify versions
  of different length can shift them (user confirmed 4 wrong, 2026-11-01). Spotify-only
  fixes go in `spotify-times.js` (built 2026-11-29); the checker page (board H2b) will make them.
- Main quiz's lyric finder (`tools\verify-player.html`, read 2026-11-01): sidebar list of
  words (filter "hide words already stamped"); stage: word pops up big at the claimed moment,
  bar with window + ticks; Play window, −/+0.5 s nudge (Shift = 5 s), volume, window
  before/after (default 5/5), Agree / Reject / Unlock / Next / Export / "Write approved to
  list"; keys Space play, A agree, R reject, N next, ←/→ nudge, ↑/↓ volume. Lyric sheet: timed
  lines, likely lines marked ("pick"), the current line highlighted, click a line = set moment.
  Verdicts in localStorage. Lyrics came from LRCLIB (line-level, often ~1–2 s early).
- Saved lyrics in the main quiz: `tools\.cache\lrc-<Artist>-<Song>.json` (277 files), each
  a list of [seconds, "line"] pairs, timed to the version LRCLIB matched (not always our mp3).
  LRCLIB lookup can be asked with a duration → can match Spotify's version. Whether the page
  can fetch LRCLIB directly (CORS from file:// and github.io) is NOT verified yet (H2c).

- History (main quiz, Sept 2026): Spotify developer playlist API returned 403 even with
  Premium — irrelevant now (no API), but don't go back there. Spotify search links per song
  already exist in the main quiz host console ("Search Spotify").

## User decisions (do not re-litigate)
- Explain plans non-technically: how it looks and works, not the internals. Every step gets
  a check: what to click, hear or see.
- "First do X" means only X. Small tasks: do several in one go.
- No mp3s in this folder — Spotify only.
- Keep this test separate from the main quiz folder, always.
- 2026-10-26 C5 verdict: BUILD ON IT — make a Spotify version of the quiz.
- 2026-10-26: Start with a small starter board (25 songs), not the whole list — see if the
  quiz turns out good first. No time for the user to check every link.
- 2026-10-27: Goal now = ALL songs + set up like the complete main game (host console, TV
  board, teams, etc.), sound from Spotify.
- 2026-10-27: OK to use the main quiz's SAVED Sept 2026 Spotify search results
  (`tools\.cache\spot-*.json`, read-only) for links — reading an old file, no developer API calls.
- 2026-10-31: Option B chosen — this folder goes on GitHub and is published as a website
  (user also wants to learn GitHub in general). Plus phones for players, joining by QR code.
  (Supersedes the main quiz's 2026-10-13 note "no QR codes needed" for this project.)
- 2026-10-31: GitHub project is PUBLIC (user: unlikely the wrong people find it). Phones: "join
  a team + buzz" first. Copilot keeps helping with the code as before; GitHub only adds save
  points + upload. Workflow: commit before asking for a big change, test, commit, Sync.
- 2026-11-01: Answer-time checker = its own page that looks like the builder and has the lyric
  finder's tools (play window, nudge, word pop-up, verdicts, keys) + a lyric sheet that
  highlights the answer word so a click snaps to it. No automatic lyric/whisper search.
- 2026-12-13: New look only on the TV board + start page (host console stays). Several looks
  to choose from (host picks), incl. a Christmas one. Later same day: add the other four ideas
  too, and Christmas tiles = individual presents that unwrap when opened.
- 2026-12-15: English AND Norwegian versions of everything (all pages incl. host console),
  picked in the host console, default English. Content (songs, answers) stays as written.
  (Replaces "English UI" for the app itself.)
- 2026-12-15: Questions should read "Which/What X is mentioned in the song?" (grammatical),
  with a ~2 s intro screen (question big, alone) before points + timer come in.
- 2026-10-26: In the main quiz, clips start from the song's beginning anyway, so the ~0.1 s
  blip before a jump doesn't matter for clips (only the answer moment jumps).
