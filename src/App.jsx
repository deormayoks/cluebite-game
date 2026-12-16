import { useState, useEffect, useRef } from "react";
import { Trophy, Landmark, Coins, Gem, Flame, Timer, Zap, Users, User, Home, Copy, Lock, PawPrint, Globe, Rocket, Utensils, Film, Shield, Music, Clapperboard, Gamepad2, Medal, Flag, Lightbulb, FlaskConical, Crown, ScrollText, Tag, HeartPulse, Puzzle } from "lucide-react";

// ---------- Decks (pure JSON; add more here). "icon" maps to ICONS ----------
const card = (id, clues, options, funFact, answerIndex = 0) => ({ id, clues, options, answerIndex, funFact });
const q = (id, clues, options, funFact) => card(id, clues.split("|"), options.split("|"), funFact);
const STARTERS = {
  football: [
    card("f1", ["I was born in Marseille to parents from Algeria.", "I scored two headers in a World Cup final.", "My career ended after a headbutt in the 2006 World Cup final."], ["Zinedine Zidane", "Thierry Henry", "Patrick Vieira", "Youri Djorkaeff"], "Zidane won the Ballon d'Or in 1998."),
    card("f2", ["I started as a winger at Monaco and had a short spell at Juventus.", "I won the 1998 World Cup and became a striker under Arsène Wenger.", "I am Arsenal's record goalscorer and wore number 14."], ["Thierry Henry", "Nicolas Anelka", "David Trezeguet", "Robert Pires"], "Henry scored 228 goals for Arsenal."),
    card("f3", ["I was in the 1994 World Cup squad but did not play a minute.", "I moved from Barcelona to Inter Milan for a world-record fee.", "'O Fenômeno', I scored twice in the 2002 World Cup final."], ["Ronaldo Nazário", "Rivaldo", "Romário", "Ronaldinho"], "He was 17 when Brazil won in 1994."),
    card("f4", ["As a youngster I had a loan spell at Preston North End.", "I scored from the halfway line against Wimbledon in 1996.", "I married a Spice Girl and my free kicks inspired a film title."], ["David Beckham", "Ryan Giggs", "Paul Scholes", "Gary Neville"], "The film was Bend It Like Beckham (2002)."),
    card("f5", ["I was named after the Scottish striker Denis Law.", "My fear of flying kept me off many away trips.", "The 'Non-Flying Dutchman', I wore number 10 for Arsenal."], ["Dennis Bergkamp", "Patrick Kluivert", "Marc Overmars", "Ruud Gullit"], "He joined Arsenal from Inter in 1995."),
  ],
  wildlife: [
    q("w1", "I can sense deep rumbles through my feet.|I am the largest land animal alive.|I have a long trunk and big ears.", "Elephant|Rhino|Hippo|Giraffe", "An elephant's trunk has tens of thousands of muscle bundles."),
    q("w2", "My tongue is dark and very long.|I have seven neck bones, just like you.|I am the tallest animal on land.", "Giraffe|Camel|Ostrich|Moose", "A newborn giraffe can be taller than many adults."),
    q("w3", "I have three hearts.|I can change colour to hide.|I have eight arms.", "Octopus|Jellyfish|Starfish|Crab", "Octopus blood is blue."),
    q("w4", "Some fathers like me balance an egg on their feet for weeks.|I am a bird that cannot fly but swims brilliantly.|I waddle on ice in a black-and-white 'suit'.", "Penguin|Puffin|Ostrich|Seal", "Emperor penguins can dive deeper than 500 metres."),
    q("w5", "Many of us find our way using echoes.|I am the only mammal that can truly fly.|I sleep hanging upside down.", "Bat|Owl|Flying squirrel|Sloth", "There are over 1,400 kinds of bat."),
  ],
  animation: [
    q("a1", "My uncle tricked me into blaming myself for a tragedy.|I grew up with a meerkat and a warthog.|I am the lion who returns to rule the Pride Lands.", "Simba|Mufasa|Scar|Alex", "The Lion King came out in 1994."),
    q("a2", "I have a pull-string voice box.|My owner is a boy called Andy.|I am the cowboy sheriff in Toy Story.", "Woody|Buzz Lightyear|Rex|Mr. Potato Head", "Toy Story (1995) was the first fully computer-animated feature film."),
    q("a3", "I was crowned queen, then fled to the mountains.|My sister is called Anna.|I have icy magic in Frozen.", "Elsa|Anna|Moana|Rapunzel", "Frozen was released in 2013."),
    q("a4", "I keep a pet snail.|I flip burgers at the Krusty Krab.|I live in a pineapple under the sea.", "SpongeBob|Patrick|Squidward|Nemo", "The series first aired in 1999."),
    q("a5", "My story began as a picture book by William Steig.|I live in a swamp and like being left alone.|I am a green ogre with a chatty donkey friend.", "Shrek|Hulk|The Grinch|Fiona", "Shrek won the first Oscar for Best Animated Feature."),
  ],
  riddles: [
    q("r1", "I have hands but cannot clap.|I have a face but no eyes.|I tick and tell you the time.", "Clock|Glove|Doll|Mirror", "Sundials told the time using shadows."),
    q("r2", "I have many keys but open no doors.|I usually have 88, black and white.|You play music on me.", "Piano|Computer keyboard|Map|Padlock", "A piano's strings are struck by little hammers."),
    q("r3", "The more I dry, the wetter I get.|I hang in bathrooms and go to the beach.|You rub yourself with me after a bath.", "Towel|Sponge|Soap|Umbrella", "Towel loops give more surface to soak up water."),
    q("r4", "I have cities but no houses, and rivers but no water.|I can be folded and I help travellers.|I show you where places are.", "Map|Globe|Postcard|Compass", "Mapmakers are called cartographers."),
    q("r5", "I am tall when young and short when old.|I wear a tiny flame.|You blow me out on a birthday cake.", "Candle|Pencil|Match|Lamp", "People once used marked candles to measure time."),
  ],
};
const PILLARS = ["Universal & Kid-Friendly", "Pop Culture & Entertainment", "Sports & Champions", "History, Science & Life"];
const TAGS = ["Family & Kids", "All Ages", "Challenge"];
// ---------- Lightweight manifest: the lobby renders from this alone ----------
const PILLAR_FILES = ["pillar1_universal.json", "pillar2_popculture.json", "pillar3_sports.json", "pillar4_history.json"];
// id:title:pillar:ageTag:icon
const DECK_MANIFEST = `wildlife:Wildlife & Amazing Animals:0:0:paw
capitals:Countries & Capital Cities:0:1:globe
landmarks:World Landmarks & Wonders:0:1:landmark
space:Space & Planets:0:0:rocket
food:Food & Dishes Around the World:0:0:food
animation:Animated Movies & Classic Cartoons:1:0:film
heroes:Superheroes & Comic Legends:1:1:shield
music:Global Music Icons (1960s–2020s):1:2:music
movies:Blockbuster Movies & Cinema Classics:1:1:clapper
games:Video Game Legends & Characters:1:1:game
football:Football Legends & World Cup Icons:2:1:trophy
olympics:Olympic Heroes & Sporting Greats:2:2:medal
teams:National Sports Teams & Stadiums:2:2:flag
inventions:Inventions That Changed the World:3:1:bulb
scientists:Famous Scientists & Trailblazers:3:2:flask
leaders:World Leaders & History Makers:3:2:crown
mythology:Mythology & World Folklore:3:2:scroll
brands:Global Brands & Famous Logos:3:1:tag
body:The Human Body & Health Facts:3:1:heart
riddles:Riddles & Everyday Objects "What Am I?":3:0:puzzle`.split("\n").map((row) => {
  const [id, title, p, a, icon] = row.split(":");
  return { id, title, pillar: PILLARS[p], ageTag: TAGS[a], icon, file: PILLAR_FILES[p] };
});

// ---------- Deck files: fetch, validate, cache ----------
const SEEN_KEY = "cluebite-seen";
// Session score history: survives a refresh, cleared when the tab or app closes
const HISTORY_KEY = "cluebite-session";
const readHistory = () => { try { return JSON.parse(window.sessionStorage.getItem(HISTORY_KEY)) || []; } catch { return []; } };
const cacheKey = (file) => "cluebite-deckfile:" + file;
const readStore = (key) => { try { return JSON.parse(window.localStorage.getItem(key)); } catch { return null; } };
const writeStore = (key, value) => { try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { console.warn("Could not save " + key, e); } };
const norm = (v) => String(v ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
const findDeck = (name) => DECK_MANIFEST.find((d) => norm(d.id) === norm(name) || norm(d.title) === norm(name));
const isText = (v) => typeof v === "string" && v.trim() !== "";

function cleanCard(c) {
  if (!Array.isArray(c?.clues) || c.clues.length !== 3 || !c.clues.every(isText)) return null;
  if (!Array.isArray(c.options) || c.options.length !== 4 || new Set(c.options.map(String)).size !== 4) return null;
  const options = c.options.map(String);
  const answerIndex = Number.isInteger(c.answerIndex) ? c.answerIndex : options.indexOf(String(c.answer));
  if (answerIndex < 0 || answerIndex > 3) return null;
  return { id: String(c.id ?? c.clues.join("|")), clues: c.clues, options, answerIndex, funFact: String(c.funFact || "") };
}

// Accepts: [decks], { decks: [...] }, a flat card list with deckId/subject, or { deckId: [cards] }
function readPillar(json, file) {
  let list = Array.isArray(json) ? json : json?.decks || json?.cards;
  if (!list) list = Object.entries(json || {}).map(([id, cards]) => ({ id, cards }));
  const decks = {}, unknown = new Set();
  let skipped = 0;
  for (const item of list) {
    const nested = Array.isArray(item?.cards);
    const names = nested ? [item.id, item.title] : [item?.deckId, item?.subjectId, item?.deck, item?.subject];
    const match = names.filter(Boolean).map(findDeck).find(Boolean);
    const cards = nested ? item.cards : [item];
    if (!match) { unknown.add(String(names.find(Boolean) || "(no deck name)")); continue; }
    const out = (decks[match.id] = decks[match.id] || []);
    for (const raw of cards) {
      const card = cleanCard(raw);
      if (!card || out.some((x) => x.id === card.id)) skipped++; else out.push(card);
    }
  }
  const problems = [];
  if (unknown.size) problems.push(`${file}: unknown deck name(s): ${[...unknown].slice(0, 5).join(", ")}.`);
  if (skipped) problems.push(`${file}: skipped ${skipped} invalid or duplicate card(s).`);
  return { decks, problems };
}

// Network first so edits show up; the cached copy covers offline play
async function loadPillar(file) {
  const cached = readStore(cacheKey(file)) || {};
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 6000);
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}decks/${file}`, { cache: "no-cache", signal: abort.signal });
    const text = await res.text();
    // Vite answers a missing file with index.html, so HTML also means "not there yet"
    if (res.status === 404 || text.trimStart().startsWith("<")) return { decks: cached, problems: [] };
    if (!res.ok) throw new Error(res.statusText);
    const result = readPillar(JSON.parse(text), file);
    if (Object.keys(result.decks).length) writeStore(cacheKey(file), result.decks);
    return { ...result, decks: { ...cached, ...result.decks } };
  } catch (e) {
    const problem = e instanceof SyntaxError ? `${file} is not valid JSON.` : Object.keys(cached).length ? "" : `Could not load ${file}.`;
    return { decks: cached, problems: problem ? [problem] : [], retry: true };
  } finally { clearTimeout(timer); }
}
const cachedDecks = () => Object.assign({}, ...PILLAR_FILES.map((f) => readStore(cacheKey(f)) || {}));

const ICONS = { paw: PawPrint, globe: Globe, landmark: Landmark, rocket: Rocket, food: Utensils, film: Film, shield: Shield, music: Music, clapper: Clapperboard, game: Gamepad2, trophy: Trophy, medal: Medal, flag: Flag, bulb: Lightbulb, flask: FlaskConical, crown: Crown, scroll: ScrollText, tag: Tag, heart: HeartPulse, puzzle: Puzzle };
const BASE = [1000, 600, 300];
const shuffle = (a) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
};
// Unseen cards come first, so nothing repeats until the whole deck has been shown
const prep = (deck, seenIds = []) => {
  const seen = new Set(seenIds);
  return [...shuffle(deck.cards.filter((c) => !seen.has(c.id))), ...shuffle(deck.cards.filter((c) => seen.has(c.id)))]
    .map((c) => ({ ...c, answer: c.options[c.answerIndex], options: shuffle(c.options) }));
};

// ---------- Persistence: artifact storage in preview, localStorage elsewhere ----------
const KEY = "threeclue-profile";
const START = { xp: 0, coins: 200, gems: 20, daily: 0, lastDay: "", imported: [], muted: false };
let canSave = true;
async function loadProfile() {
  try {
    if (window.storage) return JSON.parse((await window.storage.get(KEY, false)).value);
    return JSON.parse(window["localStorage"].getItem(KEY));
  } catch (e) { if (e.code === "read_failed") canSave = false; return null; }
}
async function saveProfile(p) {
  if (!canSave) return;
  try {
    if (window.storage) await window.storage.set(KEY, JSON.stringify(p), false);
    else window["localStorage"].setItem(KEY, JSON.stringify(p));
  } catch (e) { console.error(e); }
}

// ---------- Sound and haptics (synthesised, no audio files) ----------
let ctx, muted = false;
const wake = () => { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } catch {} };
function beep(notes, type = "sine", len = 0.12, vol = 0.2) {
  if (muted || !ctx) return;
  notes.forEach((f, i) => {
    const o = ctx.createOscillator(), v = ctx.createGain(), t = ctx.currentTime + i * len * 0.8;
    o.type = type; o.frequency.value = f;
    v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(v); v.connect(ctx.destination); o.start(t); o.stop(t + len);
  });
}
const buzz = (pattern) => { if (!muted) navigator.vibrate?.(pattern); };

// ---------- Pure game transitions ----------
const finish = (g, ok, pts = 0) => ({
  ...g, phase: "done", pts,
  players: g.players.map((p, i) => i !== g.turn ? p : { ...p, score: p.score + pts, streak: ok ? p.streak + 1 : 0 }),
  results: [...g.results, { ok, clue: g.clue, who: g.players[g.turn].name }],
});
function lose(g, why) {
  if (g.mode === "blitz") return finish(g, false);
  if (g.mode === "versus" && g.clue < 2) {
    const turn = (g.turn + 1) % g.players.length;
    return { ...g, players: g.players.map((p, i) => i === g.turn ? { ...p, streak: 0 } : p), turn, clue: g.clue + 1, time: g.limit, saved: false, phase: "pass",
      banner: `${why} Turn Passed to ${g.players[turn].name}` };
  }
  if (g.mode === "solo" && !g.saved) return { ...g, phase: "rescue", banner: why };
  return finish(g, false);
}
function nextCard(g) {
  const idx = g.idx + 1;
  if (g.mode !== "blitz" && idx >= g.queue.length) return { ...g, phase: "over" };
  const turn = idx % g.players.length;
  const pass = g.mode === "versus";
  return { ...g, idx, turn, clue: 0, out: [], saved: false, used50: false, time: g.mode === "blitz" ? g.time : g.limit, phase: pass ? "pass" : "play", banner: pass ? g.players[turn].name === "You" ? "Your card" : `${g.players[turn].name}, your card` : "" };
}

const RIVALS = [["Aiko","🇯🇵","🦊"],["Mateo","🇦🇷","🐼"],["Amara","🇳🇬","🦁"],["Priya","🇮🇳","🐯"],["Lukas","🇩🇪","🐸"],["Zoe","🇨🇦","🐧"]]
  .map(([name, flag, avatar]) => ({ name, flag, avatar, bot: true }));

// Logo: three clue bars, each shorter as you close in on the answer
const Logo = () => (
  <header className="flex items-center gap-3">
    <div aria-hidden="true" className="flex h-14 w-14 shrink-0 -rotate-6 transform flex-col items-start justify-center gap-1 rounded-2xl bg-amber-300 px-3">
      {["w-8", "w-6", "w-3"].map((w) => <span key={w} className={`h-1.5 rounded-full bg-indigo-950 ${w}`} />)}
    </div>
    <div>
      <h1 className="text-4xl font-black leading-none tracking-tight">ClueBite</h1>
      <p className="text-base font-bold text-cyan-300">3 Clues. Beat the Clock.</p>
    </div>
  </header>
);

export default function App() {
  const [profile, setProfile] = useState(START);
  const [loaded, setLoaded] = useState(false);
  const [mode, setMode] = useState("solo");
  const [roundLen, setRoundLen] = useState(5);
  const [limit, setLimit] = useState(15);
  const [count, setCount] = useState(2);
  const [hub, setHub] = useState("quick");
  const [lobby, setLobby] = useState(null);
  const [g, setG] = useState(null);
  const [ad, setAd] = useState(null);
  const [copied, setCopied] = useState("");
  const act = useRef();
  const [fileDecks, setFileDecks] = useState(cachedDecks);
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState("");
  const [notice, setNotice] = useState("");
  const [history, setHistory] = useState(readHistory);
  useEffect(() => { try { window.sessionStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch {} }, [history]);
  useEffect(() => {
    if (g?.phase !== "over") return;
    const entry = { deck: g.deck.title, mode: { solo: "Solo", versus: "Multiplayer", blitz: "Blitz" }[g.mode], players: g.players.map((p) => ({ name: p.name, score: p.score })) };
    setHistory((h) => [entry, ...h].slice(0, 30));
  }, [g?.phase === "over"]);
  const seen = useRef(readStore(SEEN_KEY) || {});
  const shown = useRef(null);
  const request = useRef(null);
  const [tab, setTab] = useState("All");
  const [tag, setTag] = useState("All");

  useEffect(() => { loadProfile().then((p) => { if (p) setProfile({ ...START, ...p }); setLoaded(true); }); }, []);
  useEffect(() => { if (loaded) saveProfile(profile); }, [profile, loaded]);

  const playing = g?.phase === "play";
  const timed = g && (g.mode === "blitz" || g.limit > 0);
  useEffect(() => {
    if (!playing || !timed || ad !== null) return;
    let last = Date.now();
    const t = setInterval(() => {
      const d = (Date.now() - last) / 1000; last = Date.now();
      setG((s) => {
        if (!s || s.phase !== "play") return s;
        const time = Math.max(0, s.time - d);
        if (time > 0) return { ...s, time };
        return s.mode === "blitz" ? { ...s, time: 0, phase: "over" } : lose({ ...s, time: 0 }, "Time's Up!");
      });
    }, 100);
    return () => clearInterval(t);
  }, [playing, timed, ad]);

  const me = g?.players[g.turn];
  const c = g && g.queue[g.idx % g.queue.length];

  function guess(opt) {
    if (g.phase !== "play") return;
    if (opt !== c.answer) return setG(lose({ ...g, out: [...g.out, opt] }, "Wrong!"));
    const span = g.mode === "blitz" ? 60 : g.limit;
    const speed = span ? 1 + 0.5 * Math.min(1, g.time / span) : 1;
    const pts = Math.round(BASE[g.clue] * speed) + 100 * me.streak;
    if (!me.bot) setProfile((p) => ({ ...p, coins: p.coins + 10, xp: p.xp + Math.round(pts / 20) }));
    setG(finish(g.mode === "blitz" ? { ...g, time: g.time + 3 } : g, true, pts));
  }
  act.current = () => {
    const good = Math.random() < [0.3, 0.55, 0.85][g.clue];
    const wrong = c.options.filter((o) => o !== c.answer && !g.out.includes(o));
    guess(good || !wrong.length ? c.answer : shuffle(wrong)[0]);
  };

  muted = profile.muted;
  const second = g ? Math.ceil(g.time) : 0;
  const ticking = playing && timed && second > 0 && second <= 5;
  useEffect(() => {
    if (!ticking) return;
    if (second > 3) return beep([660], "square", 0.06, 0.08);
    beep([990, 990], "square", 0.09, 0.15); buzz(40);
  }, [ticking, second]);
  useEffect(() => { if (playing && g.clue > 0) beep([392, 587], "triangle", 0.14); }, [g?.clue]);
  useEffect(() => {
    if (!g) return;
    const failed = () => { beep([220, 147], "sawtooth", 0.25, 0.15); buzz([120, 60, 120]); };
    if (g.phase === "pass" && g.clue > 0) { failed(); setTimeout(() => beep([523, 784, 1047], "triangle"), 450); }
    if (g.phase === "rescue") failed();
    if (g.phase === "done") { if (g.results[g.results.length - 1].ok) { beep([523, 659, 784, 1047], "triangle", 0.14); buzz(60); } else failed(); }
    if (g.phase === "over") beep([523, 523, 659, 784, 659, 1047], "triangle", 0.18);
  }, [g?.phase, g?.idx, g?.turn]);

  // Bot turns and automatic advances
  useEffect(() => {
    if (!g) return;
    let t;
    const think = 1800 + Math.random() * 2700;
    if (g.phase === "play" && me.bot) t = setTimeout(() => act.current(), g.limit ? Math.min(think, g.limit * 700) : think);
    if (g.phase === "pass" && (me.bot || g.online)) t = setTimeout(() => setG((s) => ({ ...s, phase: "play" })), 1800);
    if (g.phase === "done" && g.mode === "blitz") t = setTimeout(() => setG(nextCard), 900);
    return () => clearTimeout(t);
  }, [g?.phase, g?.turn, g?.clue, g?.idx]);

  useEffect(() => {
    if (g?.phase !== "over") return;
    const today = new Date().toDateString(), yesterday = new Date(Date.now() - 864e5).toDateString();
    setProfile((p) => ({ ...p, gems: p.gems + 1, lastDay: today, daily: p.lastDay === today ? p.daily : p.lastDay === yesterday ? p.daily + 1 : 1 }));
  }, [g?.phase === "over"]);

  // Quick Match: 5s radar, then a 1s reveal of the opponent
  useEffect(() => {
    if (lobby?.type !== "quick") return;
    const t = setTimeout(() => {
      if (lobby.left > 0) return setLobby({ ...lobby, left: lobby.left - 1 });
      start(lobby.deck, [lobby.opp]);
    }, 1000);
    return () => clearTimeout(t);
  }, [lobby]);

  // Simulated rewarded ad
  useEffect(() => {
    if (ad === null) return;
    const t = setTimeout(() => { if (ad > 1) setAd(ad - 1); else { setAd(null); extend(); } }, 1000);
    return () => clearTimeout(t);
  }, [ad]);

  function extend() {
    setG((s) => ({ ...s, saved: true, phase: "play", time: s.mode === "blitz" || s.limit ? s.time + 10 : 0 }));
  }
  function payGems() {
    if (profile.gems < 5) return;
    setProfile((p) => ({ ...p, gems: p.gems - 5 })); extend();
  }
  function fifty() {
    const wrong = shuffle(c.options.filter((o) => o !== c.answer && !g.out.includes(o))).slice(0, 2 - g.out.length);
    setProfile((p) => ({ ...p, coins: p.coins - 50 }));
    setG({ ...g, used50: true, out: [...g.out, ...wrong] });
  }
  function start(deck, rivals) {
    const humans = rivals || mode !== "versus" ? 1 : count;
    const players = [
      ...Array.from({ length: humans }, (_, i) => ({ name: humans > 1 ? `Player ${i + 1}` : "You" })),
      ...(rivals || []),
    ].map((p) => ({ ...p, score: 0, streak: 0 }));
    const lim = mode === "blitz" ? 0 : limit;
    const versus = mode === "versus";
    setCopied(""); setLobby(null);
    setG({ mode, deck, online: !!rivals, limit: lim, queue: mode === "blitz" ? prep(deck, seen.current[deck.id]) : prep(deck, seen.current[deck.id]).slice(0, roundLen), idx: 0, players, turn: 0, clue: 0, out: [], results: [], saved: false, used50: false,
      time: mode === "blitz" ? 60 : lim, phase: versus ? "pass" : "play", banner: versus ? (rivals ? "You start" : "Player 1, you start") : "" });
  }
  function pick(deck) {
    if (mode !== "versus" || hub === "local") return start(deck);
    setCopied("");
    setLobby({ type: hub, deck, left: 5, opp: shuffle(RIVALS)[0], code: "", friends: [], input: "" });
  }

  // Priority: imported by hand, then pillar file, then built-in starter
  const resolveDeck = (m, files) => {
    const own = profile.imported.find((x) => x.id === m.id);
    const cards = own?.cards || (files[m.id]?.length ? files[m.id] : STARTERS[m.id]) || [];
    return { ...m, ...own, cards, isLocked: !cards.length };
  };
  const decks = [...DECK_MANIFEST.map((m) => resolveDeck(m, fileDecks)), ...profile.imported.filter((x) => !DECK_MANIFEST.some((d) => d.id === x.id))];

  async function openDeck(d) {
    if (busy) return;
    setBusy(d.id);
    request.current = request.current || Promise.all(PILLAR_FILES.map(loadPillar));
    const results = await request.current;
    if (results.some((r) => r.retry)) request.current = null;
    const files = Object.assign({}, ...results.map((r) => r.decks));
    setFileDecks(files); setChecked(true); setBusy("");
    setNotice(results.flatMap((r) => r.problems).join(" "));
    const manifest = DECK_MANIFEST.find((m) => m.id === d.id);
    const deck = manifest ? resolveDeck(manifest, files) : d;
    if (deck.cards.length) pick(deck);
    else setNotice(`${deck.title} is coming soon!`);
  }

  // Mark a card as seen once it is actually on screen
  useEffect(() => {
    if (!playing) return;
    const card = g.queue[g.idx % g.queue.length];
    if (shown.current?.card === card && shown.current.idx === g.idx) return;
    shown.current = { card, idx: g.idx };
    const ids = new Set(g.deck.cards.map((x) => x.id));
    let list = (seen.current[g.deck.id] || []).filter((id) => ids.has(id));
    if (list.length >= ids.size) list = []; // whole deck finished: start a new cycle
    if (!list.includes(card.id)) list = [...list, card.id];
    seen.current = { ...seen.current, [g.deck.id]: list };
    writeStore(SEEN_KEY, seen.current);
  }, [playing, g?.idx]);

  const pill = (on) => `rounded-full px-4 py-3 text-base font-bold whitespace-nowrap border-2 ${on ? "bg-cyan-300 border-cyan-300 text-indigo-950" : "border-indigo-500 text-white"}`;

  const chip = (on) => `flex-1 rounded-xl py-3 text-base font-bold border-2 ${on ? "bg-amber-300 border-amber-300 text-indigo-950" : "border-indigo-700 text-indigo-200"}`;
  const big = "w-full rounded-2xl bg-amber-300 py-4 text-lg font-black text-indigo-950 active:scale-95 transition disabled:opacity-40";
  const soft = "rounded-xl border-2 border-indigo-600 px-3 py-3 text-base font-bold disabled:opacity-30 active:scale-95 transition";

  const wallet = (
    <div className="flex items-center justify-between text-base font-bold">
      <span>Level {1 + Math.floor(profile.xp / 500)}</span>
      <span className="flex items-center gap-3">
        <button className="rounded-lg border-2 border-indigo-500 px-3 py-2" aria-pressed={!profile.muted} onClick={() => setProfile((p) => ({ ...p, muted: !p.muted }))}>Sound {profile.muted ? "off" : "on"}</button>
        <span className="flex items-center gap-1"><Flame size={16} className="text-orange-400" />{profile.daily}</span>
        <span className="flex items-center gap-1"><Coins size={16} className="text-amber-300" />{profile.coins}</span>
        <span className="flex items-center gap-1"><Gem size={16} className="text-cyan-300" />{profile.gems}</span>
      </span>
    </div>
  );

  let body;
  if (!g && lobby) {
    const set = (x) => setLobby({ ...lobby, ...x });
    body = (
      <div className="space-y-4 text-center">
        <h2 className="text-2xl font-black">{lobby.deck.title}</h2>
        {lobby.type === "quick" ? (
          <div role="status" className="space-y-4">
            <div className="relative mx-auto flex h-48 w-48 items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-cyan-300 opacity-40 animate-ping" />
              <div className="absolute inset-6 rounded-full border-2 border-cyan-300 opacity-60" />
              <div className="absolute inset-12 rounded-full border-2 border-cyan-300" />
              <span className="text-5xl font-black">{lobby.left > 0 ? lobby.left : lobby.opp.avatar}</span>
            </div>
            <p className="text-xl font-bold">{lobby.left > 0 ? `ClueBite Matchmaking: Searching for a player on ${lobby.deck.title}…` : `Matched with ${lobby.opp.name} ${lobby.opp.flag}`}</p>
          </div>
        ) : (
          <>
            <button className={big} onClick={() => set({ code: shuffle(["CLUE", "PLAY", "GOAL", "STAR", "QUIZ", "LION", "MOON"])[0], friends: [] })}>Create a Room</button>
            {lobby.code && (
              <div className="space-y-3 rounded-3xl bg-indigo-900 p-4">
                <p className="text-5xl font-black tracking-widest text-amber-300">{lobby.code}</p>
                <button className={soft + " w-full"} onClick={async () => { try { await navigator.clipboard.writeText(`Join my ClueBite game! Room code: ${lobby.code}`); setCopied("Invite copied"); } catch { setCopied("Share the code shown above"); } }}>{copied || "Copy Invite"}</button>
                <p>In the room: {["You", ...lobby.friends.map((f) => `${f.name} ${f.flag}`)].join(", ")}</p>
                <div className="flex gap-2">
                  <button className={soft + " flex-1"} disabled={lobby.friends.length > 2} onClick={() => set({ friends: [...lobby.friends, shuffle(RIVALS.filter((r) => !lobby.friends.includes(r)))[0]] })}>Friend joins</button>
                  <button className={soft + " flex-1"} disabled={!lobby.friends.length} onClick={() => set({ friends: lobby.friends.slice(0, -1) })}>Friend leaves</button>
                </div>
                <button className={big} disabled={!lobby.friends.length} onClick={() => start(lobby.deck, lobby.friends)}>Start match</button>
              </div>
            )}
            <div className="flex gap-2">
              <input aria-label="Room code" value={lobby.input} maxLength={4} placeholder="CODE" onChange={(e) => set({ input: e.target.value.toUpperCase().replace(/[^A-Z]/g, "") })} className="w-full rounded-xl bg-white p-3 text-center text-2xl font-black tracking-widest text-indigo-950" />
              <button className={soft} disabled={lobby.input.length !== 4} onClick={() => start(lobby.deck, [lobby.opp])}>Join</button>
            </div>
            <p className="text-base text-indigo-200">Prototype: friends and hosts are simulated, so any 4 letters will join.</p>
          </>
        )}
        <button className={soft + " w-full"} onClick={() => setLobby(null)}>Cancel</button>
      </div>
    );
  } else if (!g) {
    body = (
      <div className="space-y-5">
        <div>
          <p className="text-lg text-indigo-200">Guess early to score big.</p>
          <div className="mt-3 h-2 rounded-full bg-indigo-900"><div className="h-2 rounded-full bg-cyan-300" style={{ width: `${(profile.xp % 500) / 5}%` }} /></div>
          <p className="mt-1 text-base text-indigo-300">{profile.xp} XP</p>
        </div>
        {history.length > 0 && (
          <details className="rounded-2xl bg-indigo-900 p-4">
            <summary className="cursor-pointer text-lg font-bold">This session's scores ({history.length})</summary>
            <ol className="mt-3 space-y-3">
              {history.map((h, i) => (
                <li key={history.length - i} className="border-t border-indigo-700 pt-2">
                  <b className="block">Game {history.length - i}: {h.deck}</b>
                  <span>{h.mode}. {h.players.map((p) => `${p.name} ${p.score}`).join(", ")}</span>
                </li>
              ))}
            </ol>
            <button className={soft + " mt-3 w-full"} onClick={() => setHistory([])}>Clear scores</button>
          </details>
        )}
        <div className="flex gap-2">
          {[["solo", "Solo", User], ["versus", "Multiplayer", Users], ["blitz", "Blitz", Zap]].map(([id, label, I]) => (
            <button key={id} onClick={() => setMode(id)} className={chip(mode === id)}><I size={18} className="mx-auto" />{label}</button>
          ))}
        </div>
        {mode === "versus" && (
          <div className="space-y-2">
            <div className="flex gap-2">
              {[["quick", "Quick Match"], ["room", "Private Room"], ["local", "Pass-and-Play"]].map(([id, label]) => <button key={id} onClick={() => setHub(id)} aria-pressed={hub === id} className={chip(hub === id)}>{label}</button>)}
            </div>
            {hub === "local" && <div className="flex gap-2">{[2, 3, 4].map((n) => <button key={n} onClick={() => setCount(n)} className={chip(count === n)}>{n} players</button>)}</div>}
            <p className="text-indigo-200">Now pick a deck below.</p>
          </div>
        )}
        {mode === "blitz" ? <p className="text-base text-indigo-200">60 seconds, +3s for each correct answer.</p> : (
          <div className="space-y-3">
            <div>
              <p className="mb-2 font-bold">Cards per round</p>
              <div className="flex gap-2">{[5, 10].map((n) => <button key={n} onClick={() => setRoundLen(n)} aria-pressed={roundLen === n} className={chip(roundLen === n)}>{n} cards</button>)}</div>
            </div>
            <div>
              <button onClick={() => setLimit(limit ? 0 : 15)} className="mb-2 flex items-center gap-2 font-bold" aria-pressed={!!limit}>
                <Timer size={18} />Timed mode: {limit ? "on" : "off"}
              </button>
              <div className="flex gap-2">{[5, 10, 15, 30, 0].map((s) => <button key={s} onClick={() => setLimit(s)} className={chip(limit === s)}>{s ? `${s}s` : "Off"}</button>)}</div>
            </div>
          </div>
        )}
        <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Pillars">
          {["All", ...PILLARS].map((x) => <button key={x} onClick={() => setTab(x)} aria-pressed={tab === x} className={pill(tab === x)}>{x === "All" ? "All pillars" : x}</button>)}
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Age filter">
          {["All", ...TAGS].map((x) => <button key={x} onClick={() => setTag(x)} aria-pressed={tag === x} className={pill(tag === x)}>{x}</button>)}
        </div>
        {notice && <p role="status" className="rounded-xl bg-indigo-900 p-3 text-base">{notice}</p>}
        {PILLARS.filter((x) => tab === "All" || tab === x).map((pillar) => {
          const list = decks.filter((d) => d.pillar === pillar && (tag === "All" || d.ageTag === tag));
          return (
            <section key={pillar} className="space-y-3">
              <h2 className="text-xl font-black">{pillar}</h2>
              {!list.length && <p className="text-indigo-200">No decks with this tag here. Try another filter.</p>}
              {list.map((d) => { const I = ICONS[d.icon] || Puzzle; return (
                <button key={d.id} onClick={() => openDeck(d)} disabled={!!busy} className={`flex w-full items-center gap-4 rounded-2xl p-4 text-left active:scale-95 transition ${d.isLocked ? "border-2 border-dashed border-indigo-500" : "bg-white text-indigo-950"}`}>
                  <I size={32} className="shrink-0" />
                  <span className="flex-1"><b className="block text-lg leading-tight">{d.title}</b>
                    <span className="text-base">{d.ageTag}, {busy === d.id ? "Loading…" : d.isLocked ? (checked ? "Coming Soon" : "Tap to load") : `${d.cards.length} cards, ${(seen.current[d.id] || []).filter((id) => d.cards.some((c) => c.id === id)).length} seen`}</span></span>
                  {d.isLocked && <Lock size={20} />}
                </button>
              ); })}
            </section>
          );
        })}
      </div>
    );
  } else if (g.phase === "over") {
    const grid = g.results.map((r) => (g.mode === "blitz" ? (r.ok ? "🟩" : "🟥")
      : [0, 1, 2].map((i) => r.ok ? (i < r.clue ? "🟨" : i === r.clue ? "🟩" : "⬛") : i <= r.clue ? "🟥" : "⬛").join("") + (g.mode === "versus" ? ` ${r.who}` : ""))).join(g.mode === "blitz" ? "" : "\n");
    const share = `ClueBite 🧠 ${g.deck.title}\n3 Clues. Beat the Clock.\n${grid}\n${g.players.map((p) => `${p.name}: ${p.score}`).join(", ")}`;
    body = (
      <div className="space-y-4 text-center">
        <h2 className="text-3xl font-black">Round over</h2>
        {[...g.players].sort((a, b) => b.score - a.score).map((p, i) => (
          <div key={p.name} className={`flex justify-between rounded-xl px-4 py-3 font-bold ${i ? "bg-indigo-900" : "bg-amber-300 text-indigo-950"}`}><span>{p.name}</span><span>{p.score}</span></div>
        ))}
        <pre className="select-all whitespace-pre-wrap rounded-2xl bg-indigo-900 p-4 text-lg">{share}</pre>
        <button className={big} onClick={async () => { try { await navigator.clipboard.writeText(share); setCopied("Copied"); } catch { setCopied("Select the text above to copy it"); } }}>
          <Copy size={16} className="inline mr-2" />{copied || "Copy results"}
        </button>
        <button className={soft + " w-full"} onClick={() => start(g.deck, g.online ? g.players.slice(1) : undefined)}>Play again</button>
        <button className={soft + " w-full"} onClick={() => setG(null)}>Back to lobby</button>
      </div>
    );
  } else {
    const span = g.mode === "blitz" ? 60 : g.limit;
    const low = span > 0 && g.time <= 3;
    const warn = span > 0 && g.time <= 5;
    const done = g.phase === "done";
    const last = g.results[g.results.length - 1];
    const locked = !playing || me.bot || ad !== null;
    body = (
      <div className="space-y-3">
        {low && playing && <div aria-hidden="true" className="danger pointer-events-none fixed inset-0" />}
        <div className="flex items-center justify-between">
          <button aria-label="Back to lobby" onClick={() => { setAd(null); setG(null); }} className={soft}><Home size={18} /></button>
          <span className="text-base font-bold">{g.mode === "blitz" ? `Card ${g.idx + 1}` : `Card ${g.idx + 1} of ${g.queue.length}`}</span>
          <div className={`timer relative h-20 w-20 ${low ? "text-red-500 beat" : warn ? "text-orange-400" : "text-cyan-300"}`}>
            <svg viewBox="0 0 36 36" className="-rotate-90 transform">
              <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.2" />
              <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeWidth="3" pathLength="100" strokeDasharray="100" strokeDashoffset={span ? 100 - Math.min(100, (g.time / span) * 100) : 0} />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-3xl font-black">{span ? Math.ceil(g.time) : "∞"}</span>
          </div>
        </div>
        <div className="flex gap-2">
          {g.players.map((p, i) => (
            <div key={p.name} className={`flex-1 rounded-xl px-2 py-1 text-center text-base ${i === g.turn ? "bg-cyan-300 text-indigo-950" : "bg-indigo-900"}`}>
              <b>{p.avatar} {p.name} {p.flag}</b><div className="text-base font-black">{p.score}</div>{p.streak > 1 && <span>🔥{p.streak}</span>}
            </div>
          ))}
        </div>

        {g.phase === "pass" ? (
          <div role="status" className="slide rounded-3xl bg-amber-300 px-6 py-12 text-center text-indigo-950">
            <p className="text-6xl">{me.avatar || (g.clue ? "⚡" : "🎯")}</p>
            <p className="mt-3 text-3xl font-black leading-tight">{g.banner}</p>
            <p className="my-4 text-xl font-bold">{g.clue ? `Steal it on clue ${g.clue + 1} for ${BASE[g.clue]}.` : g.online ? "Get ready…" : "The clock starts when you're ready."}</p>
            {!me.bot && !g.online && <button className="rounded-xl bg-indigo-950 px-6 py-3 font-bold text-white" onClick={() => setG({ ...g, phase: "play" })}>I'm ready</button>}
          </div>
        ) : (
          <>
            <div className="flex gap-1">{[0, 1, 2].map((i) => <div key={i} className={`h-2 flex-1 rounded-full ${i <= g.clue ? "bg-amber-300" : "bg-indigo-800"}`} />)}</div>
            {g.queue[g.idx % g.queue.length].clues.slice(0, g.clue + 1).map((t, i) => (
              <div key={c.id + i} className={`flip rounded-2xl p-4 leading-snug ${i === g.clue ? "bg-white text-indigo-950 font-bold text-2xl" : "bg-indigo-900 text-lg text-white"}`}>{t}{i === g.clue && !done && <span className="mt-2 block text-base font-black text-indigo-600">Worth {BASE[i]} points</span>}</div>
            ))}
            {!done && g.clue < 2 && <button disabled={locked} className={soft + " w-full"} onClick={() => setG({ ...g, clue: g.clue + 1 })}>Reveal clue {g.clue + 2} (worth {BASE[g.clue + 1]})</button>}
            <div className="grid grid-cols-2 gap-2">
              {c.options.map((o) => (
                <button key={o} disabled={locked || g.out.includes(o)} onClick={() => guess(o)}
                  className={`rounded-2xl border-2 px-2 py-4 text-xl font-bold transition active:scale-95 ${done && o === c.answer ? "bg-green-500 border-green-300" : g.out.includes(o) ? "shake bg-red-700 border-red-400 line-through" : "bg-indigo-800 border-indigo-600"}`}>{o}</button>
              ))}
            </div>
            {playing && !me.bot && (
              <div className="grid grid-cols-3 gap-2">
                <button className={soft} disabled={g.used50 || g.out.length > 1 || profile.coins < 50} onClick={fifty}>50/50<br />50 coins</button>
                <button className={soft} disabled={!span || g.saved || profile.gems < 5 || ad !== null} onClick={payGems}>+10s<br />5 gems</button>
                <button className={soft} disabled={!span || g.saved || ad !== null} onClick={() => setAd(3)}>+10s<br />Watch ad</button>
              </div>
            )}
            {me.bot && playing && <p className="text-center animate-pulse">{me.name} is thinking…</p>}
            {g.phase === "rescue" && (
              <div className="pop space-y-2 rounded-3xl border-2 border-amber-300 p-4 text-center">
                <p className="text-xl font-black">{g.banner} Save your streak?</p>
                <button className={big} disabled={profile.gems < 5 || ad !== null} onClick={payGems}>Use 5 gems</button>
                <button className={soft + " w-full"} disabled={ad !== null} onClick={() => setAd(3)}>Watch ad</button>
                <button className="py-3 text-base underline" disabled={ad !== null} onClick={() => setG(finish(g, false))}>Give up this card</button>
              </div>
            )}
            {done && (
              <div role="status" className={`pop rounded-3xl p-4 text-center ${last.ok ? "bg-green-700" : "bg-red-800"}`}>
                {last.ok && <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">{Array.from({ length: 24 }, (_, i) => <span key={i} className="confetti absolute text-2xl" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.08}s` }}>{["🎉", "⭐", "✨"][i % 3]}</span>)}</div>}
                <p className="bounce text-3xl font-black">{last.ok ? `+${g.pts}` : `It was ${c.answer}`}</p>
                {last.ok && <p className="text-xl font-bold">{last.who} got it on clue {last.clue + 1}</p>}
                <p className="my-2 text-lg">{c.funFact}</p>
                {g.mode !== "blitz" && <button className={big} onClick={() => setG(nextCard)}>{g.idx + 1 < g.queue.length ? "Next card" : "See results"}</button>}
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div onPointerDown={wake} className="min-h-screen bg-indigo-950 text-white" style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}>
      <style>{`
.pop{animation:pop .25s ease-out}@keyframes pop{from{transform:scale(.94);opacity:0}}
.flip{animation:flip .45s cubic-bezier(.2,1.4,.4,1)}@keyframes flip{from{transform:perspective(600px) rotateX(-90deg);opacity:0}}
.slide{animation:slide .4s cubic-bezier(.2,1.3,.4,1)}@keyframes slide{from{transform:translateX(100%);opacity:0}}
.shake{animation:shake .4s}@keyframes shake{25%,75%{transform:translateX(-8px)}50%{transform:translateX(8px)}}
.beat{animation:beat .5s infinite}@keyframes beat{30%{transform:scale(1.18)}}
.danger{box-shadow:inset 0 0 70px 12px rgba(239,68,68,.75);animation:glow 1s infinite}@keyframes glow{50%{opacity:.3}}
.bounce{animation:bounce .6s cubic-bezier(.2,2,.4,1)}@keyframes bounce{from{transform:scale(.3)}}
.confetti{top:-40px;animation:fall 1.6s ease-in forwards}@keyframes fall{to{transform:translateY(105vh) rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.pop,.flip,.slide,.shake,.beat,.danger,.bounce{animation:none}.confetti{display:none}}
`}</style>
      <main className="mx-auto max-w-md space-y-4 p-4"><Logo />{wallet}{body}</main>
      {ad !== null && <div className="fixed bottom-4 left-4 right-4 mx-auto max-w-md rounded-2xl bg-white p-4 text-center font-bold text-indigo-950">Simulated rewarded ad: {ad}s</div>}
    </div>
  );
}