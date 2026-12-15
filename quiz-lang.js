/* English / Norsk for every page (start page, host console, builder, TV board,
   answer-time checker).

   The pages are written in English. In Norwegian, every piece of text that
   appears on a page - including text the page writes later and pop-up
   messages - is looked up in QUIZ_NO (whole strings) and QUIZ_NO_PATTERNS
   (strings with names or numbers in them) and swapped. Anything not found
   stays English. Song titles, artists, answers and trivia are content and are
   never translated; put translate="no" on an element to keep it out.

   The host picks the language in the host console. It travels to the TV board
   with the game (state.lang) and is remembered in this browser for the other
   pages. The TV question itself ("Which country ...") is built per language by
   the board, because Norwegian needs the right hvilken / hvilket. */

const QUIZ_LANGS = [
  { id: 'en', name: 'English' },
  { id: 'no', name: 'Norsk' }
];

const QUIZ_LANG_STORE = 'musikkQuizSpotify_lang';

let quizLang = 'en';

function quizLangValid(id) {
  return QUIZ_LANGS.some(function (l) { return l.id === id; }) ? id : 'en';
}

function quizLangSaved() {
  try { return quizLangValid(localStorage.getItem(QUIZ_LANG_STORE)); } catch (err) { return 'en'; }
}

function quizLangSave(id) {
  try { localStorage.setItem(QUIZ_LANG_STORE, quizLangValid(id)); } catch (err) { /* still sent with the game */ }
}

/* Translates one piece of text into the current language. */
function quizT(text) {
  if (quizLang === 'en' || text === null || text === undefined) return text;
  const s = String(text);
  const core = s.replace(/\s+/g, ' ').trim();
  if (!core) return s;
  const done = quizTCore(core);
  if (done === null) {
    if (quizT.misses && /[A-Za-z]{2}/.test(core)) quizT.misses.add(core);
    return s;
  }
  return s.match(/^\s*/)[0] + done + s.match(/\s*$/)[0];
}

function quizTCore(core) {
  if (Object.prototype.hasOwnProperty.call(QUIZ_NO, core)) return QUIZ_NO[core];
  for (let i = 0; i < QUIZ_NO_PATTERNS.length; i++) {
    const m = core.match(QUIZ_NO_PATTERNS[i][0]);
    if (!m) continue;
    const done = QUIZ_NO_PATTERNS[i][1].apply(null, m);
    if (done !== null && done !== undefined) return done;
  }
  // "Board 2 of 3 · 20 of 25 tiles · 3 bonus": each piece on its own.
  for (let s = 0; s < QUIZ_NO_SEPARATORS.length; s++) {
    const sep = QUIZ_NO_SEPARATORS[s];
    if (core.indexOf(sep) === -1) continue;
    let any = false;
    const parts = core.split(sep).map(function (part) {
      const t = part.trim();
      if (!t) return part;
      const done = quizTCore(t);
      if (done === null) return part;
      any = true;
      return part.replace(t, done);
    });
    if (any) return parts.join(sep);
  }
  return null;
}

const QUIZ_NO_SEPARATORS = [' \u00b7 ', ' \u2014 ', '. '];

/* For the patterns: a translated piece, or the piece itself. */
function quizTPart(text) {
  const done = quizTCore(String(text).trim());
  return done === null ? text : done;
}

function quizTList(text) {
  return String(text).split(', ').map(quizTPart).join(', ');
}

function quizTNumber(text) {
  return String(text).replace('.', ',');
}

/* ---------- swapping the text on the page ---------- */

const quizLangTexts = new WeakMap();   // text node -> { en, shown }
const quizLangAttrMap = new WeakMap(); // element -> { attribute: { en, shown } }
const QUIZ_LANG_ATTRS = ['title', 'placeholder', 'aria-label'];
let quizLangObserver = null;

function quizLangSkip(el) {
  return !el || !!el.closest('script, style, textarea, [translate="no"]');
}

function quizLangText(node) {
  const cur = node.nodeValue;
  let rec = quizLangTexts.get(node);
  // Text the page changed since we last looked is the new English.
  if (!rec || rec.shown !== cur) {
    rec = { en: cur, shown: cur };
    quizLangTexts.set(node, rec);
  }
  const out = quizLang === 'en' ? rec.en : quizT(rec.en);
  rec.shown = out;
  if (out !== cur) node.nodeValue = out;
}

function quizLangAttr(el, name) {
  const cur = el.getAttribute(name);
  if (cur === null) return;
  let recs = quizLangAttrMap.get(el);
  if (!recs) quizLangAttrMap.set(el, recs = {});
  let rec = recs[name];
  if (!rec || rec.shown !== cur) rec = recs[name] = { en: cur, shown: cur };
  const out = quizLang === 'en' ? rec.en : quizT(rec.en);
  rec.shown = out;
  if (out !== cur) el.setAttribute(name, out);
}

function quizLangTree(root) {
  if (!root) return;
  if (root.nodeType === 3) {
    if (!quizLangSkip(root.parentElement)) quizLangText(root);
    return;
  }
  if (root.nodeType !== 1 || quizLangSkip(root)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) {
      if (n.nodeType === 1 && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) return NodeFilter.FILTER_REJECT;
      if (n.nodeType === 1 && n.getAttribute('translate') === 'no') return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  let node = root;
  do {
    if (node.nodeType === 3) quizLangText(node);
    else QUIZ_LANG_ATTRS.forEach(function (name) { if (node.hasAttribute(name)) quizLangAttr(node, name); });
  } while ((node = walker.nextNode()));
}

function quizLangWatch() {
  if (quizLangObserver || typeof MutationObserver === 'undefined') return;
  quizLangObserver = new MutationObserver(function (records) {
    records.forEach(function (r) {
      if (r.type === 'childList') r.addedNodes.forEach(quizLangTree);
      else if (r.type === 'characterData') quizLangTree(r.target);
      else if (!quizLangSkip(r.target)) quizLangAttr(r.target, r.attributeName);
    });
  });
  quizLangObserver.observe(document.documentElement, {
    subtree: true, childList: true, characterData: true,
    attributes: true, attributeFilter: QUIZ_LANG_ATTRS
  });
}

/* Pop-up messages from the page go through the same list. */
(function () {
  ['alert', 'confirm', 'prompt'].forEach(function (name) {
    const native = window[name];
    if (typeof native !== 'function') return;
    window[name] = function (message) {
      const args = Array.prototype.slice.call(arguments);
      args[0] = quizT(message);
      return native.apply(window, args);
    };
  });
})();

function quizLangApply(id) {
  const lang = quizLangValid(id);
  const changed = lang !== quizLang || !quizLangObserver;
  quizLang = lang;
  document.documentElement.lang = lang === 'no' ? 'nb' : 'en';
  quizLangWatch();
  if (changed) quizLangTree(document.documentElement);
  return changed;
}

/* ---------- the TV question ---------- */

/* "Which country is mentioned in the song?" / "Hvilket land nevnes i sangen?"
   Returns the words before and after the highlighted category word. */
const QUIZ_QUESTION_EN = {
  words: { bodypart: 'body part', swearword: 'swear word', drugs: 'drug' },
  what: { food: true, clothing: true, clothes: true, music: true, money: true, weather: true,
    alcohol: true, candy: true, furniture: true, jewellery: true, jewelry: true }
};

const QUIZ_QUESTION_NO = {
  food: ['Hva slags', 'mat'], country: ['Hvilket', 'land'], colour: ['Hvilken', 'farge'],
  color: ['Hvilken', 'farge'], bodypart: ['Hvilken', 'kroppsdel'], animal: ['Hvilket', 'dyr'],
  city: ['Hvilken', 'by'], number: ['Hvilket', 'tall'], drink: ['Hva slags', 'drikke'],
  car: ['Hvilken', 'bil'], name: ['Hvilket', 'navn'], instrument: ['Hvilket', 'instrument'],
  drugs: ['Hvilket', 'rusmiddel'], drug: ['Hvilket', 'rusmiddel'], company: ['Hvilket', 'firma'],
  swearword: ['Hvilket', 'banneord'], clothing: ['Hvilket', 'klesplagg'], clothes: ['Hvilket', 'klesplagg'],
  band: ['Hvilket', 'band'], artist: ['Hvilken', 'artist'], weekday: ['Hvilken', 'ukedag'],
  month: ['Hvilken', 'måned'], planet: ['Hvilken', 'planet'], fruit: ['Hvilken', 'frukt'],
  weather: ['Hva slags', 'vær'], money: ['Hvor mye', 'penger'], music: ['Hva slags', 'musikk']
};

function quizQuestionParts(category) {
  const name = String(category || '').trim();
  const key = name.toLowerCase().replace(/[^a-zæøå]/g, '');
  const plain = /^[A-ZÆØÅ][a-zæøå]*( [A-Za-zæøåÆØÅ][a-zæøå]*)*$/.test(name);
  if (quizLang === 'no') {
    const no = QUIZ_QUESTION_NO[key];
    // Unknown category: "hva slags" fits any noun.
    if (no) return { before: no[0], word: no[1], after: 'nevnes i sangen?' };
    return { before: 'Hva slags', word: plain ? name.toLowerCase() : name, after: 'nevnes i sangen?' };
  }
  return {
    before: QUIZ_QUESTION_EN.what[key] ? 'What' : 'Which',
    word: QUIZ_QUESTION_EN.words[key] || (plain ? name.toLowerCase() : name),
    after: (key === 'clothes' ? 'are' : 'is') + ' mentioned in the song?'
  };
}

/* ---------- Norwegian ---------- */

const QUIZ_NO_CATEGORIES = {
  Food: 'Mat', Country: 'Land', Colour: 'Farge', Color: 'Farge', Bodypart: 'Kroppsdel',
  'Body part': 'Kroppsdel', Animal: 'Dyr', City: 'By', Number: 'Tall', Drink: 'Drikke',
  Car: 'Bil', Name: 'Navn', Instrument: 'Instrument', Drugs: 'Rusmidler', Company: 'Firma',
  Swearword: 'Banneord', Clothing: 'Klær', Band: 'Band'
};

const QUIZ_NO_LOOKS = {
  Classic: 'Klassisk', Christmas: 'Jul', 'Record shop': 'Platebutikk', '70s game show': '70-talls gameshow',
  'Neon scoreboard': 'Neon-resultattavle', Mixtape: 'Blandekassett'
};

const QUIZ_NO_GENRES = {
  'no genre': 'ingen sjanger', electronic: 'elektronisk', kids: 'barn', other: 'annet',
  soundtrack: 'filmmusikk', explicit: 'grovt språk'
};

const QUIZ_NO = Object.assign({}, QUIZ_NO_CATEGORIES, QUIZ_NO_LOOKS, QUIZ_NO_GENRES, {
  /* --- start page --- */
  'A party music quiz for a TV: teams pick a category and points, the song plays from Spotify, and they name the answer. Three steps to get going.':
    'En musikkquiz for fest, på TV-en: lagene velger kategori og poeng, sangen spilles fra Spotify, og de sier svaret. Tre steg, så er dere i gang.',
  'Log in to Spotify': 'Logg inn på Spotify',
  'The songs play from your own Spotify, in this browser. Log in once at Spotify, then come back and reload this page.':
    'Sangene spilles fra din egen Spotify, i denne nettleseren. Logg inn på Spotify én gang, kom tilbake og last inn siden på nytt.',
  'Spotify Premium plays full songs. Without it you only get 30-second previews. Firefox may also hide your login from the player; the sound check below tells you what to do.':
    'Med Spotify Premium får du hele sanger. Uten får du bare 30 sekunders smakebiter. Firefox kan også skjule innloggingen for spilleren; lydsjekken under forteller hva du gjør.',
  'Open Spotify to log in': 'Åpne Spotify for å logge inn',
  'Sound check': 'Lydsjekk',
  'Plays a few seconds of a song to see whether you get full songs.': 'Spiller noen sekunder av en sang for å se om du får hele sanger.',
  'Run sound check': 'Kjør lydsjekk',
  'Run sound check again': 'Kjør lydsjekken igjen',
  'Start the quiz': 'Start quizen',
  'Open the host console': 'Åpne vertskonsollen',
  'Then put the board on the TV:': 'Sett så tavla på TV-en:',
  'In the host console, click': 'I vertskonsollen, klikk',
  'Drag that window to the TV and press': 'Dra vinduet over på TV-en og trykk',
  'on it.': 'i det.',
  'Keep the host console on your own screen. The answers are on it, and the music plays from it.':
    'Behold vertskonsollen på din egen skjerm. Svarene står der, og musikken spilles derfra.',
  "Volume: Spotify's player cannot be turned up or down from the page. Use your computer's volume, or the browser's slider in the Windows volume mixer.":
    'Lyd: Spotify-spilleren kan ikke skrus opp eller ned fra siden. Bruk volumet på datamaskinen, eller nettleserens glidebryter i volummikseren i Windows.',
  'Works best in Firefox, Chrome or Edge on a computer.': 'Fungerer best i Firefox, Chrome eller Edge på en datamaskin.',
  "For private parties only. The answers can be found in this site's files, so share the address with hosts, not with players.":
    'Bare for private fester. Svarene ligger i filene til siden, så del adressen med verter, ikke med spillere.',
  'Starting Spotify \u2026': 'Starter Spotify \u2026',
  'Playing \u2026 listen for a moment.': 'Spiller \u2026 lytt et øyeblikk.',
  'Full songs \u2713 You are ready to play.': 'Hele sanger \u2713 Du er klar til å spille.',
  'Only 30-second previews: Spotify\u2019s player cannot see your login. Try these, in order:':
    'Bare 30 sekunders smakebiter: Spotify-spilleren ser ikke innloggingen din. Prøv dette, i denne rekkefølgen:',
  'Only 30-second previews: this browser blocks the protected music Spotify needs. Try these, in order:':
    'Bare 30 sekunders smakebiter: nettleseren stopper den beskyttede musikken Spotify trenger. Prøv dette, i denne rekkefølgen:',
  'Sound works, but Spotify did not say how long the song is. Try again.': 'Lyden virker, men Spotify sa ikke hvor lang sangen er. Prøv igjen.',
  'Spotify did not start. Press play in the small player below once, then run the check again.':
    'Spotify startet ikke. Trykk play i den lille spilleren under én gang, og kjør sjekken igjen.',

  /* --- Spotify help (quiz-spotify.js) --- */
  'Safari only ever gets 30-second previews from Spotify\u2019s player. Use Firefox, Chrome or Edge instead.':
    'Safari får bare 30 sekunders smakebiter fra Spotify-spilleren. Bruk Firefox, Chrome eller Edge i stedet.',
  'Switch on protected music: Firefox Settings \u2192 General \u2192 Digital Rights Management (DRM) Content \u2192 tick \u201cPlay DRM-controlled content\u201d. If Firefox just started, give it a minute to finish setting this up.':
    'Slå på beskyttet musikk: Firefox-innstillinger \u2192 Generelt \u2192 DRM-innhold \u2192 kryss av for «Spill av DRM-kontrollert innhold». Har Firefox nettopp startet, gi den et minutt til å gjøre seg ferdig.',
  'Allow protected content: the browser\u2019s Settings \u2192 site permissions \u2192 \u201cProtected content\u201d must be allowed.':
    'Tillat beskyttet innhold: nettleserens innstillinger \u2192 nettstedstillatelser \u2192 «Beskyttet innhold» må være tillatt.',
  'Log in at open.spotify.com in this same browser, with the Premium account, in a normal window (not a private / incognito one).':
    'Logg inn på open.spotify.com i denne nettleseren, med Premium-kontoen, i et vanlig vindu (ikke privat / inkognito).',
  'Let Spotify\u2019s player see your login: in the small Spotify player on this page, click the song\u2019s name (or \u201cGet Spotify\u201d / \u201cGet Premium\u201d if it shows). Spotify opens in a new tab or the app. Click once in that tab, then come back. Firefox remembers this for this site for 30 days, and each quiz you play renews it. The website and a double-clicked file count as two different sites.':
    'La Spotify-spilleren se innloggingen: i den lille Spotify-spilleren på denne siden, klikk på navnet på sangen (eller «Get Spotify» / «Get Premium» hvis det står). Spotify åpnes i en ny fane eller i appen. Klikk én gang i den fanen, og kom tilbake. Firefox husker dette for siden i 30 dager, og hver quiz du spiller fornyer det. Nettsiden og en fil du dobbeltklikker teller som to ulike sider.',
  'Still previews? Click the shield icon to the left of the web address and switch off Enhanced Tracking Protection for this site.':
    'Fortsatt smakebiter? Klikk skjoldet til venstre for nettadressen og slå av Utvidet sporingsbeskyttelse for denne siden.',
  'No shield? Pages opened by double-click may not have one. Use the website instead: https://eviletheth.github.io/Music-quiz-Spotify-test/':
    'Ikke noe skjold? Sider åpnet ved dobbeltklikk har det kanskje ikke. Bruk nettsiden i stedet: https://eviletheth.github.io/Music-quiz-Spotify-test/',
  'If you have blocked third-party cookies, allow them for this site (Settings \u2192 Privacy \u2192 Third-party cookies \u2192 add this site to the allowed list).':
    'Har du blokkert tredjeparts informasjonskapsler, tillat dem for denne siden (Innstillinger \u2192 Personvern \u2192 Tredjeparts informasjonskapsler \u2192 legg siden til i listen over tillatte).',
  'Reload this page. Spotify\u2019s player checks the login only when the page opens.':
    'Last inn siden på nytt. Spotify-spilleren sjekker innloggingen bare når siden åpnes.',
  'Spotify is only playing': 'Spotify spiller bare',
  '30-second previews': '30 sekunders smakebiter',
  '. Run the sound check on the': '. Kjør lydsjekken på',
  '. Quick fix: click the song\u2019s name (or \u201cGet Spotify\u201d) in this player, click once in the Spotify tab that opens, then reload this page. More help: the sound check on the':
    '. Rask løsning: klikk navnet på sangen (eller «Get Spotify») i denne spilleren, klikk én gang i Spotify-fanen som åpnes, og last inn siden på nytt. Mer hjelp: lydsjekken på',
  'start page': 'startsiden',
  'Not sure you get full songs? Run the sound check on the': 'Usikker på om du får hele sanger? Kjør lydsjekken på',

  /* --- TV board --- */
  'Fullscreen': 'Fullskjerm',
  'Waiting for the host to start the game\u2026': 'Venter på at verten starter spillet\u2026',
  'The host console is not open yet.': 'Vertskonsollen er ikke åpnet ennå.',
  'Everyone can guess': 'Alle kan gjette',
  'Title not allowed': 'Tittelen teller ikke',
  'Song': 'Sang',
  'Artist': 'Artist',
  'Example': 'Eksempel',
  'Tap for sound': 'Trykk for lyd',
  'Bonus round': 'Bonusrunde',
  'Free for all': 'Alle mot alle',
  'Bonus trivia question': 'Bonusspørsmål',
  'Bonus trivia question \u00b7 Free for all': 'Bonusspørsmål \u00b7 Alle mot alle',
  'Nobody got it': 'Ingen klarte det',
  'Head start': 'Forsprang',
  'Time is up': 'Tiden er ute',
  'earlier': 'tidligere',

  /* --- host console: top --- */
  'Board connected': 'Tavla er koblet til',
  'Board not detected': 'Finner ikke tavla',
  'Open board window': 'Åpne tavlevinduet',
  'Example round': 'Prøverunde',
  'End example': 'Avslutt prøverunden',
  'Competitive': 'Konkurranse',
  'Guess time': 'Gjettetid',
  'sec': 'sek',
  'Longer clip each open': 'Lengre klipp for hver åpning',
  'Full songs': 'Hele sanger',
  'sec per open': 'sek per åpning',
  'Builder': 'Brettbygger',
  'Close builder': 'Lukk brettbyggeren',
  'Check answer times': 'Sjekk svartider',
  'Reset game': 'Nullstill spillet',
  'The audience board is not open yet.': 'Publikumstavla er ikke åpnet ennå.',
  'Open the board tab': 'Åpne tavlefanen',
  'Walk the room through the rules with one example song. Nothing counts.': 'Gå gjennom reglene med en eksempelsang. Ingenting teller.',
  'Start a guessing countdown the moment the clip stops. It never closes the tile.': 'Start en nedtelling for gjetting så snart klippet stopper. Den lukker aldri ruten.',
  'Nobody takes turns. Each tile either plays a longer clip every time it is opened, or plays the full song.':
    'Ingen tar tur. Hver rute spiller enten et lengre klipp hver gang den åpnes, eller hele sangen.',
  'Browse every song, re-tier and rate them, and build a board by clicking.': 'Bla i alle sangene, gi dem nivå og karakter, og bygg et brett ved å klikke.',
  'Listen to each answer moment on Spotify and move it if the word comes early or late.':
    'Lytt til hvert svarøyeblikk på Spotify og flytt det hvis ordet kommer for tidlig eller for sent.',

  /* --- host console: board panel --- */
  'Board': 'Brett',
  'Random board': 'Tilfeldig brett',
  'or a preset codeword': 'eller kodeordet til et ferdig brett',
  'Load preset': 'Last inn',
  'Traits': 'Egenskaper',
  'norsk': 'norsk',
  'Clear': 'Tøm',
  'Favour': 'Foretrekk',
  'A nudge, not a filter: favoured songs come up far more often, but a column always fills.':
    'Et dytt, ikke et filter: foretrukne sanger kommer mye oftere, men en kolonne blir alltid full.',
  '\u2605 ratings': '\u2605 karakterer',
  'Lean towards the songs you rated highly in the builder': 'Hell mot sangene du ga høy karakter i brettbyggeren',
  'Look on the TV': 'Utseende på TV-en',
  'How the TV board and the start page look': 'Hvordan TV-tavla og startsiden ser ut',
  'Changes the TV board and the start page straight away.': 'Endrer TV-tavla og startsiden med en gang.',
  'Language': 'Språk',
  'Language on every page: this console, the TV board and the start page': 'Språk på alle sidene: denne konsollen, TV-tavla og startsiden',
  'Song titles, artists and answers stay as they are.': 'Sangtitler, artister og svar blir stående som de er.',
  'A full board': 'Et fullt brett',
  'Ignored - click to require, again to exclude': 'Ignoreres – klikk for å kreve, igjen for å utelate',
  'No single boards yet - add "+Framo" after an answer to build one.': 'Ingen enkeltbrett ennå – skriv «+Framo» etter et svar for å lage et.',

  /* --- session panel --- */
  'Session': 'Økt',
  'Saved sessions': 'Lagrede økter',
  'No saved sessions yet - save one in the builder.': 'Ingen lagrede økter ennå – lagre en i brettbyggeren.',
  'Build session': 'Lag økt',
  'boards': 'brett',
  'Each board is followed by its own bonus round. No song is used twice anywhere in a session.':
    'Hvert brett følges av sin egen bonusrunde. Ingen sang brukes to ganger i samme økt.',
  'Build a new session? Scores stay, but every tile opens again.': 'Lage en ny økt? Poengene blir stående, men alle rutene åpnes igjen.',
  'Build a new board? Scores stay, but every tile opens again.': 'Lage et nytt brett? Poengene blir stående, men alle rutene åpnes igjen.',

  /* --- Spotify panel --- */
  'Songs play from Spotify in the small player at the bottom right. Log in once at open.spotify.com in this browser (Premium plays full songs), then reopen this page. If a song will not start, press play in that player once.':
    'Sangene spilles fra Spotify i den lille spilleren nede til høyre. Logg inn én gang på open.spotify.com i denne nettleseren (Premium gir hele sanger), og åpne siden på nytt. Starter ikke en sang, trykk play i den spilleren én gang.',
  "Volume: Spotify's player cannot be turned up or down from this page. Right-click the speaker icon in Windows, open the volume mixer and move the Firefox slider - it holds for every song.":
    'Lyd: Spotify-spilleren kan ikke skrus opp eller ned fra denne siden. Høyreklikk høyttalerikonet i Windows, åpne volummikseren og flytt Firefox-glidebryteren – den gjelder for alle sangene.',
  'Choose quiz folder': 'Velg quizmappe',
  'Built-in list': 'Innebygd liste',
  'Built-in music quiz ready. Choose a folder only to load a different quiz.': 'Den innebygde musikkquizen er klar. Velg en mappe bare for å laste inn en annen quiz.',
  'Using the built-in list.': 'Bruker den innebygde listen.',
  'No audio files in that folder.': 'Ingen lydfiler i den mappen.',
  'This folder contains more than one song details.txt. Keep only one.': 'Mappen har mer enn én song details.txt. Behold bare én.',
  'Sound comes out of': 'Lyden kommer fra',
  'This device': 'Denne enheten',
  'The board': 'Tavla',
  'The songs play on this device.': 'Sangene spilles på denne enheten.',
  'The board plays the songs. You still control play, pause and the clip length from here.':
    'Tavla spiller sangene. Du styrer fortsatt play, pause og klipplengde herfra.',
  'Level song volume automatically': 'Jevn ut lydnivået automatisk',
  'Turns louder songs down to match the rest.': 'Skrur ned høye sanger så de passer med resten.',

  /* --- setup and teams --- */
  'Setup': 'Oppsett',
  'How many teams are there?': 'Hvor mange lag er det?',
  'Start game': 'Start spillet',
  'Start the game first.': 'Start spillet først.',
  'Reset the game? All scores and opened tiles are cleared.': 'Nullstille spillet? Alle poeng og åpnede ruter slettes.',
  'Teams (names stay editable during the game)': 'Lag (navnene kan endres underveis)',
  'Keyboard keys (?)': 'Hurtigtaster (?)',
  'UP': 'TUR',
  'The glowing team is up. Click a team to make it their turn.': 'Laget som lyser har tur. Klikk på et lag for å gi dem turen.',
  "Click to make it this team's turn": 'Klikk for å gi dette laget turen',

  /* --- clue board --- */
  'Clue board - click a clue to put it on the big screen': 'Spillebrett – klikk på en rute for å vise den på storskjermen',
  'Missed - nobody got it': 'Bom – ingen klarte det',
  'nobody': 'ingen',
  'Accepted answer': 'Godkjent svar',
  'Answer': 'Svar',
  'Answer screen': 'Svarskjerm',
  'Play': 'Spill',
  'Pause': 'Pause',
  'Restart clip': 'Start klippet på nytt',
  '+10 sec': '+10 sek',
  'Nobody got it - close as a miss': 'Ingen klarte det – lukk som bom',
  'Nobody got it - retire the tile': 'Ingen klarte det – legg bort ruten',
  'Nobody got it - show the answer': 'Ingen klarte det – vis svaret',
  'Done - close the tile': 'Ferdig – lukk ruten',
  'Skip trivia - close the tile': 'Hopp over spørsmålet – lukk ruten',
  'Cancel': 'Avbryt',
  'Close the tile': 'Lukk ruten',
  'Bonus trivia': 'Bonusspørsmål',
  'Show the question': 'Vis spørsmålet',
  'Search Spotify': 'Søk på Spotify',
  'Search YouTube': 'Søk på YouTube',
  'Everyone can guess - the song keeps playing until you pause it, then award the points.':
    'Alle kan gjette – sangen spiller til du pauser, gi så poengene.',
  'Open to all': 'Åpen for alle',
  'Full song': 'Hele sangen',
  'Playback blocked - press Play.': 'Avspilling blokkert – trykk Spill.',
  'Starting on Spotify\u2026': 'Starter på Spotify\u2026',
  'No audio file for this one - play it yourself, the countdown still runs.': 'Ingen lydfil til denne – spill den selv, nedtellingen går likevel.',
  'The board cannot reach a folder you picked by hand - rename the files to match the board, or switch the sound back to this device.':
    'Tavla når ikke en mappe du har valgt selv – gi filene navn som passer brettet, eller flytt lyden tilbake til denne enheten.',
  'Pause the song to play an answer moment.': 'Sett sangen på pause for å spille et svarøyeblikk.',
  'Sound is on the board - answer moments only play from this device.': 'Lyden er på tavla – svarøyeblikk spilles bare fra denne enheten.',
  'Named the artist (+1, tile stays open)': 'Sa artisten (+1, ruten blir åpen)',
  'Named the song title (+1, tile stays open)': 'Sa sangtittelen (+1, ruten blir åpen)',
  'Bonus: named the artist (+1, tile stays open)': 'Bonus: sa artisten (+1, ruten blir åpen)',
  'Bonus: named the song title (+1, tile stays open)': 'Bonus: sa sangtittelen (+1, ruten blir åpen)',
  'Wrong answer: deduct points, tile stays open': 'Feil svar: trekk poeng, ruten blir åpen',
  'Correct answer: award points and turn the tile over': 'Riktig svar: gi poeng og snu ruten',
  'Right answer: award the points and show the answer': 'Riktig svar: gi poengene og vis svaret',
  'Wrong answer: deduct points, the song stays open': 'Feil svar: trekk poeng, sangen blir åpen',
  'Correct answer: award the points and close the bonus song': 'Riktig svar: gi poengene og lukk bonussangen',
  'The answer is on the big screen - give the points to the team that got it.': 'Svaret står på storskjermen – gi poengene til laget som klarte det.',
  'Song list with Spotify links': 'Sangliste med Spotify-lenker',
  'Bonus song list with Spotify links': 'Bonussangliste med Spotify-lenker',
  'Tile': 'Rute',
  'Find it': 'Finn den',
  'Category': 'Kategori',
  'Bonus': 'Bonus',
  'The whole song plays until you pause it - then hand out the points.': 'Hele sangen spilles til du pauser – del så ut poengene.',
  'Start the song over': 'Start sangen på nytt',
  'Worth': 'Verdt',
  'Bonus round - for after the board is empty': 'Bonusrunde – når brettet er tomt',
  'Standalone songs, one per category. The whole song plays until you pause it, then you decide what the answer was worth.':
    'Frittstående sanger, én per kategori. Hele sangen spilles til du pauser, så bestemmer du hva svaret var verdt.',
  'Example round - nothing here counts': 'Prøverunde – ingenting her teller',
  'Start the example over': 'Start prøverunden på nytt',
  'Rules': 'Regler',
  '10 seconds of playback for 1- and 2-pointers \u00b7 20 seconds for 3 and up \u00b7 Ask the host to sing a line: \u00b11 point (use the \u22121 / +1 buttons on the team cards) \u00b7 Bonus after the category answer: +1 for the artist (+A) and +1 for the song title (+S) \u00b7 Once every team has missed a tile it turns green and is open to the whole room \u00b7 When the board is empty the bonus round starts: one standalone song per category, played in full until the host pauses it, worth whatever the host sets. \u00b7 "Example round" up at the top is a throwaway tile on a pretend scoreboard - play it however you like, it changes nothing.':
    '10 sekunder avspilling for 1- og 2-poengere \u00b7 20 sekunder for 3 og oppover \u00b7 Be verten synge en linje: \u00b11 poeng (bruk \u22121 / +1 på lagkortene) \u00b7 Bonus etter kategorisvaret: +1 for artisten (+A) og +1 for sangtittelen (+S) \u00b7 Når alle lag har bommet på en rute, blir den grønn og åpen for hele rommet \u00b7 Når brettet er tomt starter bonusrunden: én frittstående sang per kategori, spilt helt til verten pauser, verdt det verten bestemmer. \u00b7 «Prøverunde» øverst er en øvingsrute på en late-som-poengtavle – spill den som du vil, den endrer ingenting.',

  /* --- keyboard keys --- */
  'Keyboard keys': 'Hurtigtaster',
  'Any song': 'Alle sanger',
  'Space': 'Mellomrom',
  'Play / pause': 'Spill / pause',
  'Restart the clip (bonus: start the song over)': 'Start klippet på nytt (bonus: start sangen på nytt)',
  'Give the points to team 1\u20138': 'Gi poengene til lag 1\u20138',
  'Wrong answer: take the points off team 1\u20138': 'Feil svar: trekk poengene fra lag 1\u20138',
  'Normal tile (teams take turns)': 'Vanlig rute (lagene tar tur)',
  'The team that is up got it: points, answer on screen, their 5 sec head start': 'Laget som har tur klarte det: poeng, svaret på skjermen, deres 5 sek forsprang',
  'Miss: close the tile, next team is up': 'Bom: lukk ruten, neste lag har tur',
  'Free for all (green tile, free-for-all mode) and bonus songs': 'Alle mot alle (grønn rute, alle-mot-alle-modus) og bonussanger',
  'Show the answer, no points yet': 'Vis svaret, ingen poeng ennå',
  'Then give the points to the team that got it': 'Gi så poengene til laget som klarte det',
  'Nobody got it: close it': 'Ingen klarte det: lukk den',
  'Next: trivia question if there is one, otherwise close the tile': 'Neste: bonusspørsmål hvis det finnes, ellers lukk ruten',
  'Close the tile (skips trivia)': 'Lukk ruten (hopper over spørsmålet)',
  'Trivia': 'Bonusspørsmål',
  'Show the question \u2192 show the answer \u2192 close': 'Vis spørsmålet \u2192 vis svaret \u2192 lukk',
  'Give the trivia points to that team': 'Gi spørsmålspoengene til det laget',
  'Anywhere': 'Hvor som helst',
  'Show / hide this list (Escape closes it)': 'Vis / skjul denne listen (Escape lukker den)',
  'Keys do nothing while you type in a box, in the builder, or in the example round.': 'Tastene gjør ingenting mens du skriver i et felt, i brettbyggeren eller i prøverunden.',
  'Keys:': 'Taster:',
  'all keys': 'alle taster',
  'play/pause \u00b7': 'spill/pause \u00b7',
  'restart \u00b7': 'start på nytt \u00b7',
  'start over \u00b7': 'start på nytt \u00b7',
  'show the answer, no points \u00b7': 'vis svaret, ingen poeng \u00b7',
  'give the points \u00b7': 'gi poengene \u00b7',
  'give to that team \u00b7': 'gi til det laget \u00b7',
  'give the points to that team \u00b7': 'gi poengene til det laget \u00b7',
  'take off \u00b7': 'trekk fra \u00b7',
  'nobody got it \u00b7': 'ingen klarte det \u00b7',
  'nobody got it': 'ingen klarte det',
  'nobody got it, close': 'ingen klarte det, lukk',
  'miss, next team up \u00b7': 'bom, neste lag har tur \u00b7',
  'show the question \u00b7': 'vis spørsmålet \u00b7',
  'close': 'lukk',
  'or': 'eller',
  'Close': 'Lukk',

  /* --- builder --- */
  'Board builder': 'Brettbygger',
  'Save changes': 'Lagre endringer',
  'Save board': 'Lagre brett',
  'Save session': 'Lagre økt',
  'Reset': 'Tilbakestill',
  'Empty the board': 'Tøm brettet',
  '+ board': '+ brett',
  'Summary': 'Oversikt',
  'Open a session': 'Åpne en økt',
  'or one board': 'eller ett brett',
  'New board': 'Nytt brett',
  'New session': 'Ny økt',
  'empty': 'tomt',
  'none yet': 'ingen ennå',
  'Filter': 'Filter',
  'Show everything': 'Vis alt',
  'Bonus-able only': 'Bare bonus-egnede',
  'Fun 4+ only': 'Bare moro 4+',
  'Pick a song': 'Velg en sang',
  'Paste these over the files in your music folder': 'Lim inn disse over filene i musikkmappen din',
  'Copy': 'Kopier',
  '\uD83D\uDD12 Tiers & tags': '\uD83D\uDD12 Nivåer og merker',
  '\uD83D\uDD13 Tiers & tags': '\uD83D\uDD13 Nivåer og merker',
  '\uD83D\uDD12 Ratings': '\uD83D\uDD12 Karakterer',
  '\uD83D\uDD13 Ratings': '\uD83D\uDD13 Karakterer',
  'Write ratings, genres, years and tiers, plus every board that has a codeword.': 'Skriv karakterer, sjangre, år og nivåer, og alle brett som har kodeord.',
  'Board codeword': 'Kodeord for brettet',
  'Write just the board on screen.': 'Skriv bare brettet på skjermen.',
  'Session name': 'Navn på økta',
  'Renumber every board from the session name and write them all.': 'Nummerer alle brettene etter navnet på økta og skriv alle.',
  'Add another board. It cannot reuse any song from the earlier ones.': 'Legg til et brett til. Det kan ikke bruke sanger fra de tidligere.',
  'Categories, fun ratings, genres and decades of every board in this session': 'Kategorier, morokarakterer, sjangre og tiår for alle brettene i økta',
  'Pick a category. Rows with only one song left fill themselves.': 'Velg en kategori. Rader med bare én sang igjen fyller seg selv.',
  'Click to pick a category for this column': 'Klikk for å velge kategori for denne kolonnen',
  'Hide songs that cannot go in this board\'s bonus round': 'Skjul sanger som ikke kan være i bonusrunden til dette brettet',
  'Show only songs rated 4 or 5 in that category': 'Vis bare sanger med karakter 4 eller 5 i den kategorien',
  'Search artist, song or answer': 'Søk etter artist, sang eller svar',
  'Click to edit tiers, genre and year': 'Klikk for å endre nivå, sjanger og år',
  'Click to lock tiers, genre and year again': 'Klikk for å låse nivå, sjanger og år igjen',
  'Click to rate songs': 'Klikk for å gi sanger karakter',
  'Click to stop rating by accident': 'Klikk for å unngå å gi karakter ved et uhell',
  'Ratings are locked': 'Karakterene er låst',
  'How entertaining is this song here? Click the lit block again to clear it.': 'Hvor morsom er sangen her? Klikk den opplyste blokken igjen for å fjerne karakteren.',
  'Start an empty, unnamed board': 'Start et tomt brett uten navn',
  'Drop the board you are looking at': 'Fjern brettet du ser på',
  'Drop this board out of the session?': 'Ta dette brettet ut av økta?',
  'Nothing picked yet - use the Bonus button on a song in the list.': 'Ingenting valgt ennå – bruk Bonus-knappen på en sang i listen.',
  'Pick a category for this column': 'Velg kategori for denne kolonnen',
  'Session summary': 'Oversikt over økta',
  'Keep': 'Behold',
  'Use this one and send the others back to the list': 'Bruk denne og send de andre tilbake til listen',
  'Take this out of the bonus round': 'Ta denne ut av bonusrunden',
  'Take this off the board': 'Ta denne av brettet',
  'Unlock tiers to change this': 'Lås opp nivåene for å endre dette',
  'On the board now': 'På brettet nå',
  'Put this on the board': 'Sett denne på brettet',
  'year': 'år',
  'Clear its tiles to change or drop this column': 'Tøm rutene for å endre eller fjerne kolonnen',
  'drop this column': 'fjern kolonnen',
  'Double-click for every song that fits this spot': 'Dobbeltklikk for alle sangene som passer her',
  'Start fresh? Unsaved changes are lost.': 'Begynne på nytt? Endringer som ikke er lagret går tapt.',
  'Throw away every change since the last save?': 'Kaste alle endringer siden forrige lagring?',
  'Close the builder? Unsaved changes are lost.': 'Lukke brettbyggeren? Endringer som ikke er lagret går tapt.',
  'Give the board a codeword first, then press Save board.': 'Gi brettet et kodeord først, og trykk så Lagre brett.',
  'The board already holds five categories.': 'Brettet har allerede fem kategorier.',
  'The local server did not answer, so nothing was written.': 'Den lokale serveren svarte ikke, så ingenting ble skrevet.',
  'This page was opened by double-clicking, so it cannot write files itself.': 'Siden ble åpnet ved dobbeltklikk, så den kan ikke skrive filer selv.',
  'Choose your quiz folder first - saving the built-in copy would wipe the comments out of your files.':
    'Velg quizmappen først – å lagre den innebygde kopien ville fjernet kommentarene i filene dine.',
  'Copying is blocked here - select the box and press Ctrl+C.': 'Kopiering er blokkert her – merk feltet og trykk Ctrl+C.',
  'Saving\u2026': 'Lagrer\u2026',
  'Free as a bonus': 'Ledig som bonus',

  /* --- answer-time checker --- */
  'Check answer times': 'Sjekk svartider',
  'Only songs to check': 'Bare sanger som skal sjekkes',
  'Hide words marked right': 'Skjul ord som er merket riktige',
  'Search song or artist': 'Søk etter sang eller artist',
  '\u25b6 Play the moment': '\u25b6 Spill øyeblikket',
  'Now!': 'Nå!',
  's before,': 's før,',
  's after': 's etter',
  'Looks right': 'Ser riktig ut',
  'Not sure': 'Usikker',
  'Next': 'Neste',
  'Answer moment': 'Svarøyeblikk',
  'Back to the mp3 time': 'Tilbake til mp3-tiden',
  'play': 'spill',
  'looks right': 'ser riktig ut',
  'not sure': 'usikker',
  'next': 'neste',
  'Move the moment earlier': 'Flytt øyeblikket tidligere',
  'Move the moment later': 'Flytt øyeblikket senere',
  'Tap while it plays, the moment you hear the word': 'Trykk mens den spiller, i det du hører ordet',
  'Pick an answer word on the left': 'Velg et svarord til venstre',
  'Lyrics': 'Sangtekst',
  'Copy fixes': 'Kopier rettelsene',
  'The fixes are kept in this browser. "Copy fixes" gives the whole new': 'Rettelsene lagres i denne nettleseren. «Kopier rettelsene» gir hele den nye',
  ': paste it to Copilot (or over that file), then commit and Sync.': ': lim den inn til Copilot (eller over den filen), og gjør så commit og Sync.',
  'Versions of the lyrics, by song length': 'Versjoner av sangteksten, etter lengde',
  'Set the moment here and play it': 'Sett øyeblikket her og spill det',
  'Looking up the lyrics\u2026': 'Henter sangteksten\u2026',
  'No timed lyrics found for this song. Use the buttons above to find the word by ear.': 'Fant ingen tidsatt sangtekst til denne sangen. Bruk knappene over for å finne ordet på gehør.',
  'Lyrics from lrclib.net, looked up live': 'Sangtekst fra lrclib.net, hentet direkte',
  'click a line to hear it, click a marked word to set the moment': 'klikk en linje for å høre den, klikk et merket ord for å sette øyeblikket',
  'No moved words waiting \u2014 the game already has every fix.': 'Ingen flyttede ord venter \u2014 spillet har allerede alle rettelsene.',
  'Copied. Paste it to Copilot, then commit and Sync.': 'Kopiert. Lim den inn til Copilot, og gjør så commit og Sync.',
  'Select the box and press Ctrl+C.': 'Merk feltet og trykk Ctrl+C.',
  'Nothing to show. Untick "Only songs to check" or clear the search.': 'Ingenting å vise. Fjern krysset for «Bare sanger som skal sjekkes» eller tøm søket.',
  'This song has no Spotify link, so it cannot be checked here.': 'Denne sangen har ingen Spotify-lenke, så den kan ikke sjekkes her.',
  'Spotify did not start. Press play in the small player at the bottom right once, then try again.': 'Spotify startet ikke. Trykk play i den lille spilleren nede til høyre én gang, og prøv igjen.',
  'Spotify only gives 30-second previews here. Log in at open.spotify.com in this browser, then reload this page.':
    'Spotify gir bare 30 sekunders smakebiter her. Logg inn på open.spotify.com i denne nettleseren, og last inn siden på nytt.',
  'Press play first, then tap Now! the moment you hear the word.': 'Trykk play først, og trykk så Nå! i det du hører ordet.',
  'No other words in this song': 'Ingen andre ord i denne sangen',
  'reported wrong': 'meldt feil',
  'different length on Spotify': 'annen lengde på Spotify',
  'not moved': 'ikke flyttet',
  'marked right': 'merket riktig',
  'close the tile \u00b7': 'lukk ruten \u00b7',
  'next (trivia or close) \u00b7': 'neste (spørsmål eller lukk) \u00b7',
  '\u2014 cannot fill a column, bonus only': '\u2014 kan ikke fylle en kolonne, bare bonus',
  'Open': 'Åpne'
});

function quizNoCat(name) {
  return QUIZ_NO_CATEGORIES[name] || name;
}

function quizNoCats(list) {
  return String(list).split(', ').map(quizNoCat).join(', ');
}

/* Filter / favour descriptions: genres, decades and "Norwegian songs". */
function quizNoWhat(what) {
  let m = what.match(/^songs from the (\d{4})s$/);
  if (m) return 'sanger fra ' + m[1] + '-tallet';
  if (what === 'Norwegian songs') return 'norske sanger';
  return QUIZ_NO_GENRES[what] || what;
}

function quizNoFilters(text) {
  return text
    .replace(/, only (.+?)(?=, no |, leaning to |$)/, function (all, x) { return ', bare ' + x.split(' or ').map(quizTPart).join(' eller '); })
    .replace(/, no (.+?)(?=, leaning to |$)/, function (all, x) { return ', uten ' + x.split(', ').map(quizTPart).join(', '); })
    .replace(/, leaning to (.+)$/, function (all, x) { return ', heller mot ' + x.split(' and ').map(quizNoWhat).join(' og '); });
}

const QUIZ_NO_PATTERNS = [];

QUIZ_NO_PATTERNS.push(
  /* numbers and counts */
  [/^(\d+) points?$/, function (all, n) { return n + ' poeng'; }],
  [/^(\d+) songs?$/, function (all, n) { return n + (n === '1' ? ' sang' : ' sanger'); }],
  [/^(\d+) tiles?$/, function (all, n) { return n + (n === '1' ? ' rute' : ' ruter'); }],
  [/^(\d+) wrong$/, function (all, n) { return n + ' feil'; }],
  [/^(\d+) bonus$/, function (all, n) { return n + ' bonus'; }],
  [/^(\d+) bonus songs$/, function (all, n) { return n + ' bonussanger'; }],
  [/^(\d+) of (\d+)$/, function (all, a, b) { return a + ' av ' + b; }],
  [/^(\d+) of (\d+) tiles$/, function (all, a, b) { return a + ' av ' + b + ' ruter'; }],
  [/^(\d+) of (\d+) tiles, (\d+) bonus songs$/, function (all, a, b, c) { return a + ' av ' + b + ' ruter, ' + c + ' bonussanger'; }],
  [/^(\d+) of (\d+) songs(, fun average ([\d.]+))?$/, function (all, a, b, f, avg) { return a + ' av ' + b + ' sanger' + (f ? ', moro i snitt ' + quizTNumber(avg) : ''); }],
  [/^tiers locked\.$/, function () { return 'nivåene er låst.'; }],
  [/^unfinished$/, function () { return 'uferdig'; }],
  [/^(\d+) still need a choice$/, function (all, n) { return n + ' må fortsatt velges'; }],
  [/^(\d+) answer words? listed$/, function (all, n) { return n + (n === '1' ? ' svarord' : ' svarord') + ' i listen'; }],
  [/^(\d+) moved words? not in the game yet\.$/, function (all, n) { return n + ' flyttede ord er ikke i spillet ennå.'; }],

  /* teams and keys */
  [/^'(\d\d)s$/, function (all, n) { return n + '-tallet'; }],
  [/^or codewords: (.+)$/, function (all, list) { return 'eller kodeord: ' + list; }],
  [/^Team (\d+)$/, function (all, n) { return 'Lag ' + n; }],
  [/^Key (\d+)$/, function (all, n) { return 'Tast ' + n; }],
  [/^(.+) got it \u00b7$/, function (all, who) { return quizTPart(who) + ' klarte det \u00b7'; }],

  /* categories */
  [/^(.+) (\d+)$/, function (all, cat, n) { return QUIZ_NO_CATEGORIES[cat] ? QUIZ_NO_CATEGORIES[cat] + ' ' + n : null; }],
  [/^(.+) \u2014 bonus only$/, function (all, cat) { return quizNoCat(cat) + ' \u2014 bare bonus'; }],
  [/^cannot fill a column, bonus only$/, function () { return 'kan ikke fylle en kolonne, bare bonus'; }],
  [/^(.+) \u00b7 (\d+) p$/, function (all, cat, n) { return quizNoCat(cat) + ' \u00b7 ' + n + ' p'; }],
  [/^(.+) row (\d+)$/, function (all, cat, n) { return quizNoCat(cat) + ' rad ' + n; }],

  /* page titles */
  [/^(.+) \(Spotify\) - Host Console$/, function (all, t) { return t + ' (Spotify) \u2013 Vertskonsoll'; }],
  [/^(.+) - Board$/, function (all, t) { return t + ' \u2013 Tavle'; }],

  /* TV board */
  [/^Song ([\d.]+) sec$/, function (all, s) { return 'Sang ' + quizTNumber(s) + ' sek'; }],
  [/^Answers ([\d.]+) sec$/, function (all, s) { return 'Svar ' + quizTNumber(s) + ' sek'; }],
  [/^(.+) guess$/, function (all, who) { return quizTPart(who) + ' gjetter'; }],
  [/^(.+) \u00b7 earlier$/, function (all, who) { return quizTPart(who) + ' \u00b7 tidligere'; }],
  [/^\+(\d+) to (.+?)( - the answer is on the big screen\.)?$/, function (all, n, who, tail) {
    return '+' + n + ' til ' + quizTPart(who) + (tail ? ' \u2013 svaret står på storskjermen.' : '');
  }],
  [/^Bonus song (\d+)$/, function (all, n) { return 'Bonussang ' + n; }],

  /* host console: tiles */
  [/^Taken by (.+?)( \(\+(\d+)\))?$/, function (all, who, p, n) { return 'Tatt av ' + quizTPart(who) + (p ? ' (+' + n + ')' : ''); }],
  [/^Trivia: (.+)$/, function (all, who) { return 'Bonusspørsmål: ' + quizTPart(who); }],
  [/^Play ([\d.]+) sec$/, function (all, s) { return 'Spill ' + quizTNumber(s) + ' sek'; }],
  [/^Head start ([\d.]+) s$/, function (all, s) { return 'Forsprang ' + quizTNumber(s) + ' s'; }],
  [/^Nobody got it \((\d+) of (\d+)\)$/, function (all, a, b) { return 'Ingen klarte det (' + a + ' av ' + b + ')'; }],
  [/^Nobody got it - close as a miss \((\d+) of (\d+)\)$/, function (all, a, b) { return 'Ingen klarte det – lukk som bom (' + a + ' av ' + b + ')'; }],
  [/^Answer screen - (.+) alone for (\d+) sec, then everyone\. Only \+S and \+A are left to give\.$/, function (all, who, n) {
    return 'Svarskjerm – ' + quizTPart(who) + ' alene i ' + n + ' sek, så alle. Bare +S og +A er igjen å gi.';
  }],
  [/^Answer screen - nobody has the points yet\. Press the team's number key \(or click its \+(\d+)\) to give them\.$/, function (all, n) {
    return 'Svarskjerm – ingen har fått poengene ennå. Trykk tallet til laget (eller klikk +' + n + ') for å gi dem.';
  }],
  [/^(.+) \u2014 the board flashes it up after ([\d.]+) sec$/, function (all, word, s) { return word + ' \u2014 tavla viser det etter ' + quizTNumber(s) + ' sek'; }],
  [/^Title not allowed: (.+)$/, function (all, list) { return 'Tittelen teller ikke: ' + list; }],
  [/^Play where "(.+)" is sung, then come back here$/, function (all, w) { return 'Spill der «' + w + '» synges, og hopp tilbake hit'; }],
  [/^Hear "(.+)" \(([\d.]+)s\) - click again to stop$/, function (all, w, s) { return 'Hør «' + w + '» (' + quizTNumber(s) + ' s) – klikk igjen for å stoppe'; }],
  [/^Artist already named earlier tonight by (.+)$/, function (all, who) { return 'Artisten ble sagt tidligere i kveld av ' + quizTPart(who); }],
  [/^Song title already named earlier tonight by (.+)$/, function (all, who) { return 'Sangtittelen ble sagt tidligere i kveld av ' + quizTPart(who); }],
  [/^Played earlier tonight - already named: (.+)\. No points for that again\.$/, function (all, list) {
    return 'Spilt tidligere i kveld – allerede sagt: ' + list.replace(/song title/g, 'sangtittel').replace(/artist/g, 'artist') + '. Ingen poeng for det igjen.';
  }],
  [/^The question is on the big screen\. First team with the right answer gets (\d+) points\.$/, function (all, n) {
    return 'Spørsmålet står på storskjermen. Første lag med riktig svar får ' + n + ' poeng.';
  }],
  [/^The answer is on the big screen\. If a team got it, press its number key \(or click its \+(\d+)\)\.$/, function (all, n) {
    return 'Svaret står på storskjermen. Klarte et lag det, trykk tallet til laget (eller klikk +' + n + ').';
  }],
  [/^Nobody got it - the answer is on the big screen\.$/, function () { return 'Ingen klarte det – svaret står på storskjermen.'; }],
  [/^On the board: (.+)$/, function (all, x) { return 'På tavla: ' + x; }],
  [/^Could not play (.+) - play the song yourself\.$/, function (all, x) { return 'Kunne ikke spille ' + x + ' – spill sangen selv.'; }],
  [/^Could not play (.+)\.$/, function (all, x) { return 'Kunne ikke spille ' + x + '.'; }],
  [/^Could not load (.+)\.$/, function (all, x) { return 'Kunne ikke laste inn ' + x + '.'; }],
  [/^(.+) loaded\.$/, function (all, x) { return x + ' er lastet inn.'; }],
  [/^(\d+) of (\d+) clues matched from (\d+) audio files\.$/, function (all, a, b, c) { return a + ' av ' + b + ' ruter funnet blant ' + c + ' lydfiler.'; }],
  [/^Still missing: (.+)\.$/, function (all, x) { return 'Mangler fortsatt: ' + x + '.'; }],

  /* host console: boards and sessions */
  [/^Preset "(.+?)"(.*?): (.+)\.$/, function (all, name, filters, cats) { return 'Ferdig brett «' + name + '»' + quizNoFilters(filters) + ': ' + quizNoCats(cats) + '.'; }],
  [/^Random board(.*?): (.+)\.$/, function (all, filters, cats) { return 'Tilfeldig brett' + quizNoFilters(filters) + ': ' + quizNoCats(cats) + '.'; }],
  [/^Session board (\d+): (.+)\.$/, function (all, n, cats) { return 'Øktbrett ' + n + ': ' + quizNoCats(cats) + '.'; }],
  [/^Board (\d+)( \u26a0)?$/, function (all, n, warn) { return 'Brett ' + n + (warn || ''); }],
  [/^Board (\d+) - (.+)$/, function (all, n, preset) { return 'Brett ' + n + ' \u2013 ' + preset; }],
  [/^Board (\d+) of (\d+)$/, function (all, a, b) { return 'Brett ' + a + ' av ' + b; }],
  [/^Move to board (\d+)\? Scores stay, but every tile opens again\.$/, function (all, n) {
    return 'Gå til brett ' + n + '? Poengene blir stående, men alle rutene åpnes igjen.';
  }],
  [/^Session "(.+)"$/, function (all, name) { return 'Økt «' + name + '»'; }],
  [/^Unfinished: only (\d+) of 25 tiles, the rest is filled at random$/, function (all, n) { return 'Uferdig: bare ' + n + ' av 25 ruter, resten fylles tilfeldig'; }],
  [/^Only (\d+) of 25 tiles - unfinished$/, function (all, n) { return 'Bare ' + n + ' av 25 ruter – uferdig'; }],
  [/^Only songs with "(.+)"$/, function (all, t) { return 'Bare sanger med «' + quizTPart(t) + '»'; }],
  [/^Never songs with "(.+)"$/, function (all, t) { return 'Aldri sanger med «' + quizTPart(t) + '»'; }],
  [/^Lean towards (.+)$/, function (all, what) { return 'Hell mot ' + quizNoWhat(what); }],
  [/^Show only (.+)$/, function (all, what) { return 'Vis bare ' + quizNoWhat(what); }],
  [/^Showing only (.+) - click to hide it instead$/, function (all, what) { return 'Viser bare ' + quizNoWhat(what) + ' – klikk for å skjule i stedet'; }],
  [/^Hiding (.+) - click to clear$/, function (all, what) { return 'Skjuler ' + quizNoWhat(what) + ' – klikk for å fjerne'; }],
  [/^Open - click again to leave it$/, function () { return 'Åpen – klikk igjen for å forlate den'; }],
  [/^Leave "(.+)" and start an empty board$/, function (all, s) { return 'Forlat «' + s + '» og start et tomt brett'; }],
  [/^Open "(.+)"\? Unsaved changes are lost\.$/, function (all, s) { return 'Åpne «' + s + '»? Endringer som ikke er lagret går tapt.'; }],
  [/^Open the "(.+)" session\? Unsaved changes are lost\.$/, function (all, s) { return 'Åpne økta «' + s + '»? Endringer som ikke er lagret går tapt.'; }],
  [/^Unfinished: (.+)\. They will be marked with a warning\. Save anyway\?$/, function (all, list) {
    return 'Uferdig: ' + list + '. De blir merket med en advarsel. Lagre likevel?';
  }],

  /* builder */
  [/^Tier (\d+)$/, function (all, n) { return 'Nivå ' + n; }],
  [/^(.+) - also fits here with the title word counting$/, function (all, first) { return quizTPart(first) + ' – passer også her hvis tittelordet teller'; }],
  [/^Title counts here \(tier (\d+) without it\)$/, function (all, n) { return 'Tittelen teller her (nivå ' + n + ' uten den)'; }],
  [/^Title not allowed here \(tier (\d+) with it\)$/, function (all, n) { return 'Tittelen teller ikke her (nivå ' + n + ' med den)'; }],
  [/^No song in (.+) sits at tier (\d+) yet\.$/, function (all, cat, n) { return 'Ingen sang i ' + quizNoCat(cat) + ' ligger på nivå ' + n + ' ennå.'; }],
  [/^Board (\d+) already uses this song$/, function (all, n) { return 'Brett ' + n + ' bruker allerede denne sangen'; }],
  [/^This board already plays it in (.+)$/, function (all, where) { return 'Dette brettet spiller den allerede i ' + quizTPart(where); }],
  [/^In board (\d+)$/, function (all, n) { return 'I brett ' + n; }],
  [/^free as a bonus$/, function () { return 'ledig som bonus'; }],
  [/^Already on this board in (.+)$/, function (all, where) { return 'Allerede på dette brettet i ' + quizTPart(where); }],
  [/^Not a bonus: (.+)$/, function (all, why) { return 'Ikke bonus: ' + quizTPart(why); }],
  [/^board (\d+) already uses it in (.+)$/, function (all, n, cat) { return 'brett ' + n + ' bruker den allerede i ' + quizNoCat(cat); }],
  [/^board (\d+) uses it in another category$/, function (all, n) { return 'brett ' + n + ' bruker den i en annen kategori'; }],
  [/^Put this in the bonus round instead of on the board \(max (\d+)\)$/, function (all, n) { return 'Sett denne i bonusrunden i stedet for på brettet (maks ' + n + ')'; }],
  [/^Whole session \u2014 (\d+) tiles$/, function (all, n) { return 'Hele økta \u2014 ' + n + ' ruter'; }],
  [/^average ([\d.]+)(.*)$/, function (all, avg, rest) { return 'snitt ' + quizTNumber(avg) + rest.replace('unrated', 'uten karakter'); }],
  [/^(.+) \(also board (.+)\)$/, function (all, name, list) { return quizTPart(name) + ' (også brett ' + list + ')'; }],
  [/^Give "(.+)" a tier first\.$/, function (all, s) { return 'Gi «' + s + '» et nivå først.'; }],
  [/^The board already holds five categories\. Empty one before adding (.+)\.$/, function (all, cat) {
    return 'Brettet har allerede fem kategorier. Tøm en før du legger til ' + quizNoCat(cat) + '.';
  }],
  [/^"(.+)" is already on this board in (.+)\.$/, function (all, s, where) { return '«' + s + '» er allerede på dette brettet i ' + quizTPart(where) + '.'; }],
  [/^"(.+)" is already used on board (\d+)\.$/, function (all, s, n) { return '«' + s + '» er allerede brukt på brett ' + n + '.'; }],
  [/^"(.+)" is already used on (.+) in this session\.$/, function (all, s, where) { return '«' + s + '» er allerede brukt på ' + where.replace(/^board /, 'brett ') + ' i denne økta.'; }],
  [/^"(.+)" cannot be a bonus: (.+)\.$/, function (all, s, why) { return '«' + s + '» kan ikke være bonus: ' + quizTPart(why) + '.'; }],
  [/^The bonus round is full at (\d+) songs\.$/, function (all, n) { return 'Bonusrunden er full med ' + n + ' sanger.'; }],
  [/^"(.+)" belongs to the "(.+)" session\. Open the session so its other boards are loaded too\.$/, function (all, t, s) {
    return '«' + t + '» hører til økta «' + s + '». Åpne økta så de andre brettene også lastes inn.';
  }],
  [/^"(.+)" is part of the "(.+)" session\. Open that session and use Save session, or give this board its own codeword\.$/, function (all, t, s) {
    return '«' + t + '» er en del av økta «' + s + '». Åpne den økta og bruk Lagre økt, eller gi brettet sitt eget kodeord.';
  }],
  [/^"(.+)" can only use letters, numbers, - and _\.$/, function (all, t) { return '«' + t + '» kan bare bruke bokstaver, tall, - og _.'; }],
  [/^"(.+)" still has (\d+) cell\(s\) with two songs in\. Pick a keeper first\.$/, function (all, t, n) {
    return '«' + t + '» har fortsatt ' + n + ' rute(r) med to sanger. Velg hvilken som skal bli først.';
  }],
  [/^Name the session first - its boards become Name1, Name2 and so on\.$/, function () {
    return 'Gi økta et navn først – brettene blir Navn1, Navn2 og så videre.';
  }],
  [/^The rewritten files would not parse: (.+)$/, function (all, e) { return 'De omskrevne filene kunne ikke leses: ' + e; }],
  [/^Saved to the music folder \u2014 (.+)$/, function (all, rest) { return 'Lagret i musikkmappen \u2014 ' + rest; }],
  [/^Ready to paste\. (.*)$/, function (all, rest) { return 'Klar til å lime inn. ' + rest; }],

  /* answer-time checker */
  [/^Move this song\u2019s other (word|(\d+) words) by (.+)$/, function (all, w, n, by) {
    return 'Flytt sangens ' + (n ? n + ' andre ord' : 'andre ord') + ' med ' + by;
  }],
  [/^Could not reach the lyrics service \((.+)\)\. Use the buttons above to find the word by ear\.$/, function (all, e) {
    return 'Fikk ikke kontakt med sangtekst-tjenesten (' + e + '). Bruk knappene over for å finne ordet på gehør.';
  }],
  [/^this version is (-?\d+) s off Spotify\u2019s, so line times may be off too$/, function (all, n) {
    return 'denne versjonen er ' + n + ' s unna Spotify sin, så linjetidene kan også være feil';
  }],
  [/^mp3 time ([\d:.]+)$/, function (all, t) { return 'mp3-tid ' + t; }],
  [/^\u00b7 (.+)$/, function (all, rest) { const done = quizTCore(rest); return done === null ? null : '\u00b7 ' + done; }],
  [/^moved ([+\u2212-]?[\d:.]+ ?s?)$/, function (all, t) { return 'flyttet ' + t; }],
  [/^Spotify song ([\d:.]+)$/, function (all, t) { return 'Spotify-sang ' + t; }],
  [/^move 0\.5 s \($/, function () { return 'flytt 0,5 s ('; }],
  [/^(.+) \((\d+)\)$/, function (all, group, n) { return QUIZ_NO_CATEGORIES[group] || group === 'Bonus round' ? quizTPart(group) + ' (' + n + ')' : null; }]
);
