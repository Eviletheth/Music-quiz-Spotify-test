# Musikk Quiz (Spotify)

A party music quiz for a TV. Teams pick a category and a number of points, a song clip plays from Spotify, and the team names the answer word hidden in the song. Norwegian songs and English songs, English buttons.

**Play it here:** https://eviletheth.github.io/Music-quiz-Spotify-test/

## What you need

- A computer with Firefox, Chrome or Edge.
- Your own Spotify login in that browser. **Spotify Premium plays full songs**; without it you only get 30-second previews.
- A TV or second screen for the board (optional, but that's the fun part).

## How to start

1. Open the address above and log in to Spotify when it asks.
2. Run the **sound check** on the start page. It should say "Full songs".
3. Click **Open the host console**. Start a game with your teams.
4. Click **Open board window**, drag it to the TV and press **Fullscreen**.
5. Keep the host console on your own screen: it has the answers, the music and the scoring.

## Good to know

- For private parties only.
- The answers are in this project's files, so share the address with hosts, not with players.
- Saved games stay in the browser they were played in.
- Volume is set with your computer's volume, not on the page.
- Only 30-second previews? Run the sound check on the start page; it lists the fix for your browser. In Firefox: click the song's name (or "Get Spotify") inside the small Spotify player, click once in the Spotify tab that opens, then reload. Firefox then lets the player see your login on this site for 30 days.

## What's in here

| File | What it is |
|---|---|
| `index.html` | Start page with the Spotify login help and the sound check |
| `Musikk quiz host console.html` | The host's screen: board, teams, scoring, builder |
| `Musikk quiz board.html` | The TV screen |
| `check-times.html` | For hosts: listen to each answer moment on Spotify and move it if the word comes early or late (opened from the host console) |
| `quiz-core.js` | The game itself, including the built-in songs and answers |
| `quiz-spotify.js` | Plays the songs through Spotify's normal embedded player |
| `spotify-links.js` | Which Spotify song belongs to each quiz song |
| `spotify-times.js` | Answer moments moved to fit Spotify's version of a song |
| `looks.css`, `quiz-looks.js` | The looks for the TV board and start page (Classic, Christmas, Record shop, 70s game show, Neon scoreboard, Mixtape), picked under "Look on the TV" in the host console |
| `fonts/` | Fonts for the looks, each with its licence file: Mountains of Christmas and Permanent Marker (Apache License 2.0), Bebas Neue, Shrikhand and Orbitron (SIL Open Font License) |
| `quiz-lang.js` | English / Norsk for every page, picked under "Language" in the host console (or English / Norsk at the top of the start page). Song titles, artists and answers are never translated |
| `.github/` | Planning notes and the Copilot planner used to build it |
