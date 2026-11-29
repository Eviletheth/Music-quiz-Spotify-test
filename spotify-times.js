/* Spotify copy: answer moments re-timed for Spotify's version of a song.

   The built-in answer times come from our own mp3 files. Where Spotify's
   version is longer or shorter, a word can come early or late. A time here
   (seconds from the start of the SPOTIFY song) replaces the old one
   everywhere: tiles, the bonus round, the builder and the TV board.

   Format: "Artist - Song" written exactly as in the quiz list, then
   "word": seconds. The "Check answer times" page will make these lines.
   This file must load before quiz-core.js. */
const QUIZ_SPOTIFY_TIMES = {
  // "Elton John - Your Song": { "Green": 61.5, "Blue": 62.0 },
};
