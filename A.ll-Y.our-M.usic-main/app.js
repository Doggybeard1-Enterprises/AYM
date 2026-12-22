const seedTracks = [
  {
    id: "holocene", title: "Holocene", artist: "Bon Iver", album: "Bon Iver, Bon Iver", year: "2011",
    mood: "calm", moodLabel: "Perspective", colors: "linear-gradient(135deg,#7f9580,#384a46 62%,#242f30)",
    caption: "A reminder that being small in the world can feel like freedom.",
    coreMeaning: "Feeling small can also mean being free from having to matter to everyone.",
    lyricThemes: ["Perspective", "Humility", "Memory", "Belonging"],
    insight: "This song holds two things at once: the ache of feeling insignificant and the quiet relief of realizing you don't have to be the center of everything. Its spacious arrangement lets that perspective arrive slowly, without demanding an answer.",
    listenFor: "Notice how the layers gather and recede. What feels different when you let the song make room around you?",
    prompt: "Where in your life could “small” also mean “free”?"
  },
  {
    id: "good-days", title: "Good Days", artist: "SZA", album: "Good Days — Single", year: "2020",
    mood: "seen", moodLabel: "Hope, gently", colors: "linear-gradient(135deg,#baa07c,#74554c 58%,#382d30)",
    caption: "Hope doesn't have to be loud to be real.",
    coreMeaning: "You can hope for a better day while still carrying what hurts today.",
    lyricThemes: ["Rumination", "Self-forgiveness", "Hope"],
    insight: "The song moves between being caught in your thoughts and reaching toward a softer future. That push and pull can feel familiar: healing isn't a straight line, and wanting better days can coexist with not being there yet.",
    listenFor: "Listen for the shift between inward-looking verses and the more open, floating chorus. Which part feels closest to you today?",
    prompt: "What is one small thing you hope to make room for?"
  },
  {
    id: "vienna", title: "Vienna", artist: "Billy Joel", album: "The Stranger", year: "1977",
    mood: "calm", moodLabel: "Take your time", colors: "linear-gradient(135deg,#b38d61,#6e503e 58%,#302923)",
    caption: "Permission to slow down when the world says hurry.",
    coreMeaning: "You don't have to rush into becoming who you are.",
    lyricThemes: ["Ambition", "Time", "Self-acceptance"],
    insight: "Beneath its warm, unhurried piano is a gentle challenge to constant striving. The song reframes patience not as giving up, but as trusting that a meaningful life doesn't need to happen all at once.",
    listenFor: "Let the piano set the pace. Where are you measuring yourself against a timeline that may not be yours?",
    prompt: "What would “enough for today” look like?"
  },
  {
    id: "dog-days", title: "Dog Days Are Over", artist: "Florence + The Machine", album: "Lungs", year: "2008",
    mood: "energy", moodLabel: "Release", colors: "linear-gradient(135deg,#d2955d,#aa563f 60%,#572f35)",
    caption: "A rush of movement for when you need to shake something loose.",
    coreMeaning: "Leaving fear behind can feel like stepping into a new life.",
    lyricThemes: ["Release", "Change", "Momentum"],
    insight: "Percussion and voice keep building until standing still feels like its own kind of effort. The song turns change into something physical: not necessarily easy, but possible to move through one breath and one step at a time.",
    listenFor: "Notice where your body wants to move as the arrangement grows. There's no right way to let energy out.",
    prompt: "What are you ready to stop carrying for a moment?"
  },
  {
    id: "landslide", title: "Landslide", artist: "Fleetwood Mac", album: "Fleetwood Mac", year: "1975",
    mood: "seen", moodLabel: "Change & becoming", colors: "linear-gradient(135deg,#a8a27a,#73795d 60%,#343e38)",
    caption: "A tender companion for standing at the edge of change.",
    coreMeaning: "Growing means facing change and wondering who you're becoming.",
    lyricThemes: ["Aging", "Change", "Identity"],
    insight: "Rather than make change sound triumphant or tragic, the song meets it with uncertainty. Its intimacy makes room for looking back honestly while still wondering who you might become.",
    listenFor: "The spare guitar leaves space around each thought. What changes when you let uncertainty be present without solving it?",
    prompt: "What part of you has changed in a way you can honor?"
  },
  {
    id: "weightless", title: "Weightless", artist: "Marconi Union", album: "Weightless — Single", year: "2011",
    mood: "calm", moodLabel: "Slow down", colors: "linear-gradient(135deg,#8296a0,#526b72 60%,#293a42)",
    caption: "A slow-moving soundscape for easing into a quieter moment.",
    coreMeaning: "An unfolding soundscape makes room for stillness without words.",
    lyricThemes: [],
    lyricNote: "This is an instrumental; its meaning comes through the arrangement and your own listening, not lyrics.",
    insight: "This instrumental unfolds gradually, with soft textures and no lyrics to follow. You might use it as gentle background while taking a few slower breaths, or simply let it be sound without needing to turn it into anything.",
    listenFor: "Try noticing one sound at a time, then the spaces between them. If focusing doesn't feel good, let your attention wander.",
    prompt: "What does your body need in this moment?"
  },
  {
    id: "rivers-and-roads", title: "Rivers and Roads", artist: "The Head and the Heart", album: "The Head and the Heart", year: "2011",
    mood: "release", moodLabel: "Longing & connection", colors: "linear-gradient(135deg,#9d866e,#71594d 60%,#35363a)",
    caption: "For missing someone and honoring what the connection meant.",
    coreMeaning: "Distance can separate people without erasing what they mean to each other.",
    lyricThemes: ["Separation", "Longing", "Friendship"],
    insight: "The song gives longing a communal shape, building from a personal feeling into many voices carrying it together. It can be a way to acknowledge distance without pretending the bond has stopped mattering.",
    listenFor: "Notice how the voices gather. Is there someone you wish you could share this moment with?",
    prompt: "What would you want someone you miss to know?"
  },
  {
    id: "shake-it-out", title: "Shake It Out", artist: "Florence + The Machine", album: "Ceremonials", year: "2011",
    mood: "release", moodLabel: "Letting go", colors: "linear-gradient(135deg,#a57270,#724954 60%,#342e3a)",
    caption: "A big, open-hearted exhale for what you’re ready to release.",
    coreMeaning: "You can acknowledge regret without letting it define what comes next.",
    lyricThemes: ["Regret", "Renewal", "Release"],
    insight: "A sweeping arrangement gives regret somewhere to go without pretending the past can be erased. The song's lift can feel like choosing to move forward while still acknowledging what you carry.",
    listenFor: "Follow the build and see whether it changes your breathing or posture. You don't have to force a feeling to match the music.",
    prompt: "Is there one thing you can set down just for tonight?"
  },
  {
    id: "three-little-birds", title: "Three Little Birds", artist: "Bob Marley & The Wailers", album: "Exodus", year: "1977",
    mood: "energy", moodLabel: "A gentle lift", colors: "linear-gradient(135deg,#b9a36b,#767b4d 60%,#373e31)",
    caption: "Warm, easygoing optimism for a day that needs a little light.",
    coreMeaning: "A simple reassurance that worry doesn't have to own the present.",
    lyricThemes: ["Reassurance", "Resilience", "Everyday hope"],
    insight: "Its light rhythm and repetition make reassurance feel less like a lecture and more like something you can hum along with. Let the brightness be a small companion, without asking it to fix everything.",
    listenFor: "Notice the sway in the rhythm. What is one ordinary thing that feels a little easier when you slow down?",
    prompt: "What small comfort can you let yourself receive today?"
  },
  {
    id: "motion-sickness", title: "Motion Sickness", artist: "Phoebe Bridgers", album: "Stranger in the Alps", year: "2017",
    mood: "seen", moodLabel: "Naming the feeling", colors: "linear-gradient(135deg,#aa8585,#765761 60%,#353140)",
    caption: "For the complicated relief of finally saying it plainly.",
    coreMeaning: "Moving on can include anger and clarity; feeling better doesn't erase what happened.",
    lyricThemes: ["Betrayal", "Anger", "Recovery", "Ambivalence"],
    insight: "The song pairs a deceptively buoyant arrangement with sharply observed hurt. That contrast can make space for the messiness of moving on: anger, humor, and sadness don't have to take turns.",
    listenFor: "Listen to the contrast between the bright movement and the emotional weight. Which feeling have you been trying to make simpler?",
    prompt: "What truth would feel good to name, even just to yourself?"
  }
];

const moods = [
  ["any", "Everything"], ["calm", "A little calm"], ["seen", "Feel understood"],
  ["energy", "Find a spark"], ["release", "Let it out"]
];
const musicPlatforms = [
  ["Spotify", (query) => `https://open.spotify.com/search/${encodeURIComponent(query)}`],
  ["Apple Music", (query) => `https://music.apple.com/search?term=${encodeURIComponent(query)}`],
  ["YouTube Music", (query) => `https://music.youtube.com/search?q=${encodeURIComponent(query)}`],
  ["YouTube", (query) => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`],
  ["Amazon Music", (query) => `https://music.amazon.com/search/${encodeURIComponent(query)}`],
  ["Deezer", (query) => `https://www.deezer.com/search/${encodeURIComponent(query)}`],
  ["TIDAL", (query) => `https://listen.tidal.com/search?q=${encodeURIComponent(query)}`],
  ["SoundCloud", (query) => `https://soundcloud.com/search?q=${encodeURIComponent(query)}`],
  ["Bandcamp", (query) => `https://bandcamp.com/search?q=${encodeURIComponent(query)}`],
  ["Audiomack", (query) => `https://audiomack.com/search?q=${encodeURIComponent(query)}`],
  ["Qobuz", (query) => `https://www.qobuz.com/us-en/search?q=${encodeURIComponent(query)}`],
  ["Pandora", (query) => `https://www.pandora.com/search/${encodeURIComponent(query)}`],
  ["iHeart", (query) => `https://www.iheart.com/search/?q=${encodeURIComponent(query)}`]
];
const moodNames = { any: "Surprise me", calm: "A little calm", seen: "To feel understood", energy: "A spark of energy", release: "To let it out" };
const fallbackTrack = (track) => ({
  ...track,
  album: "Your collection",
  year: "Your note",
  colors: ({ calm: "linear-gradient(135deg,#8296a0,#526b72 60%,#293a42)", seen: "linear-gradient(135deg,#a18a7d,#705657 60%,#37313a)", energy: "linear-gradient(135deg,#c59b63,#966646 60%,#40372d)", release: "linear-gradient(135deg,#a57270,#724954 60%,#342e3a)", any: "linear-gradient(135deg,#a3a17a,#6d725c 60%,#343a34)" })[track.mood],
  caption: track.note || "A song you wanted to keep close.",
  coreMeaning: track.note || "Only you can define what this song means to you.",
  lyricThemes: [],
  lyricNote: track.note ? "Your note is a personal reading; no lyric analysis has been generated for this song." : "No lyric analysis is attached to personal songs yet. Add a note to capture what the words mean to you.",
  insight: track.note ? `A note from you: “${track.note}”` : "You saved this song because something about it mattered. Give yourself a moment to notice what comes up when you listen again.",
  listenFor: "Listen in whatever way feels right today. You can pause, skip, or come back whenever you like.",
  prompt: "What does this song mean to you right now?",
  userAdded: true
});

const state = {
  mood: "any",
  search: "",
  saved: readStorage("allyourmusic.saved", []),
  customTracks: readStorage("allyourmusic.custom", [])
};
const allTracks = () => [...state.customTracks.map(fallbackTrack), ...seedTracks];
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function readStorage(key, fallback) {
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    return Array.isArray(stored) ? stored : fallback;
  } catch {
    return fallback;
  }
}
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast("Couldn’t save on this device. Check your browser storage settings.");
  }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function trackCard(track) {
  const saved = state.saved.includes(track.id);
  return `<article class="track-card">
    <div class="cover" style="--cover:${track.colors}">
      <span class="cover-tag">${escapeHTML(track.album)}</span>
      <span class="cover-art" aria-hidden="true">♫</span>
      <button class="save-button${saved ? " saved" : ""}" data-save="${escapeHTML(track.id)}" aria-label="${saved ? "Remove from" : "Save to"} your collection" aria-pressed="${saved}">${saved ? "♥" : "♡"}</button>
    </div>
    <div class="track-info"><div class="track-title-line"><h3 class="track-title">${escapeHTML(track.title)}</h3></div>
      <p class="track-artist">${escapeHTML(track.artist)}${track.year && !track.userAdded ? ` · ${escapeHTML(track.year)}` : ""}</p>
      <p class="track-caption"><span class="track-caption-label">BOILED DOWN</span>${escapeHTML(track.coreMeaning || track.caption)}</p>
      <div class="track-footer"><span class="feeling-tag">${escapeHTML(track.moodLabel)}</span><button class="deep-dive-link" data-detail="${escapeHTML(track.id)}">Deep dive <span>↗</span></button></div>
    </div>
  </article>`;
}
function render() {
  const selectedTracks = state.mood === "any" ? seedTracks.slice(0, 6) : allTracks().filter((track) => track.mood === state.mood);
  $("#track-grid").innerHTML = selectedTracks.map(trackCard).join("");
  $("#empty-state").classList.toggle("hidden", selectedTracks.length !== 0);
  $("#track-grid").classList.toggle("hidden", selectedTracks.length === 0);

  const query = state.search.trim().toLowerCase();
  const filtered = allTracks().filter((track) => {
    const matchesText = !query || [track.title, track.artist, track.album, track.moodLabel, track.caption, track.coreMeaning, ...(track.lyricThemes || []), track.insight].join(" ").toLowerCase().includes(query);
    return matchesText && (state.mood === "any" || track.mood === state.mood);
  });
  $("#explore-grid").innerHTML = filtered.map(trackCard).join("");
  $("#explore-empty").classList.toggle("hidden", filtered.length !== 0);
  $("#explore-grid").classList.toggle("hidden", filtered.length === 0);

  const savedTracks = allTracks().filter((track) => state.saved.includes(track.id));
  $("#saved-grid").innerHTML = savedTracks.map(trackCard).join("");
  $("#saved-empty").classList.toggle("hidden", savedTracks.length !== 0);
  $("#saved-grid").classList.toggle("hidden", savedTracks.length === 0);
  $("#saved-count").textContent = savedTracks.length;
  $$(".mood-chip").forEach((button) => button.classList.toggle("selected", button.dataset.mood === state.mood));
  $$(".filter-chip").forEach((button) => button.classList.toggle("active", button.dataset.mood === state.mood));
  $("#recommendation-kicker").textContent = state.mood === "any" ? "A FEW PLACES TO BEGIN" : `${moodNames[state.mood].toUpperCase()} · PICKED FOR YOU`;
  $("#recommendations-title").textContent = state.mood === "any" ? "Songs to sit with" : "A few songs for this feeling";
}
function renderFilters() {
  $("#explore-filters").innerHTML = moods.map(([id, label]) => `<button class="filter-chip" data-mood="${id}">${label}</button>`).join("");
}
function renderPlatformLinks(query = "") {
  const searchTerm = query.trim();
  $("#platform-count").textContent = musicPlatforms.length;
  $("#platform-links").innerHTML = musicPlatforms.map(([name, search]) => {
    const enabled = searchTerm.length > 0;
    const linkAttributes = enabled
      ? `href="${escapeHTML(search(searchTerm))}" target="_blank" rel="noopener noreferrer"`
      : 'aria-disabled="true" tabindex="-1"';
    return `<a class="platform-link${enabled ? "" : " disabled"}" ${linkAttributes}><span class="platform-mark" aria-hidden="true">${escapeHTML(name.slice(0, 1))}</span><span>${escapeHTML(name)}</span><span class="platform-arrow" aria-hidden="true">↗</span></a>`;
  }).join("");
  $("#platform-hint").textContent = searchTerm
    ? "Choose a platform to open its search. Your query is only shared when you follow a link."
    : "Type a song or artist to get search links for every platform.";
}
function buildPlatformSearchUrl(name, query) {
  const platform = musicPlatforms.find(([platformName]) => platformName === name);
  if (!platform) throw new Error(`Unknown music platform: ${name}`);
  return platform[1](query);
}
function showView(view) {
  $$(".view").forEach((section) => section.classList.toggle("active", section.id === `${view}-view`));
  $$(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2600);
}
function openDetail(id) {
  const track = allTracks().find((item) => item.id === id);
  if (!track) return;
  const listenUrl = buildPlatformSearchUrl("YouTube Music", `${track.title} ${track.artist}`);
  const artistSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(`${track.artist} ${track.title} artist interview song meaning`)}`;
  const lyricBreakdown = track.lyricThemes?.length
    ? `<div class="lyric-themes">${track.lyricThemes.map((theme) => `<span class="lyric-theme">${escapeHTML(theme)}</span>`).join("")}</div><p class="detail-note">Themes are a close reading of the song, not quoted lyrics.</p>`
    : `<p>${escapeHTML(track.lyricNote || "This song has no lyric themes listed.")}</p>`;
  $("#detail-content").innerHTML = `<p class="eyebrow">A CLOSER LISTEN</p>
    <div class="detail-cover" style="--cover:${track.colors}"><span>${escapeHTML(track.album)}${track.year && !track.userAdded ? ` · ${escapeHTML(track.year)}` : ""}</span></div>
    <div class="detail-title-row"><div><h2 id="detail-title">${escapeHTML(track.title)}</h2><p class="detail-artist">${escapeHTML(track.artist)}</p></div>
      <button class="save-button${state.saved.includes(id) ? " saved" : ""}" data-save="${escapeHTML(id)}" aria-label="${state.saved.includes(id) ? "Remove from" : "Save to"} your collection" aria-pressed="${state.saved.includes(id)}">${state.saved.includes(id) ? "♥" : "♡"}</button>
    </div>
    <div class="core-meaning"><p class="eyebrow">THE MEANING, BOILED DOWN</p><p>${escapeHTML(track.coreMeaning || track.caption)}</p></div>
    <div class="detail-block"><p class="eyebrow">WHAT THE LYRICS POINT TOWARD</p>${lyricBreakdown}</div>
    <div class="detail-block"><p class="eyebrow">THE FEELING</p><p>${escapeHTML(track.insight)}</p></div>
    <div class="detail-block"><p class="eyebrow">LISTEN FOR</p><p>${escapeHTML(track.listenFor)}</p></div>
    <div class="detail-block"><p class="eyebrow">A QUESTION TO TAKE WITH YOU</p><p class="detail-prompt">${escapeHTML(track.prompt)}</p></div>
    <div class="detail-block"><p class="eyebrow">THE ARTIST'S PERSPECTIVE</p><p class="detail-note">This is a close reading, not a confirmed statement of ${escapeHTML(track.artist)}'s intent. Look for an interview or official note to hear their own perspective.</p></div>
    <div class="detail-actions"><a class="listen-link" href="${listenUrl}" target="_blank" rel="noopener noreferrer">Find this song to listen <span>↗</span></a><a class="listen-link" href="${artistSearchUrl}" target="_blank" rel="noopener noreferrer">Search artist commentary <span>↗</span></a></div>
    <p class="care-note"><span>✳</span><span>Interpretations are invitations, not diagnoses. Your own connection to a song matters most.</span></p>`;
  $("#detail-dialog").showModal();
}
function toggleSaved(id) {
  const wasSaved = state.saved.includes(id);
  state.saved = wasSaved ? state.saved.filter((item) => item !== id) : [...state.saved, id];
  writeStorage("allyourmusic.saved", state.saved);
  render();
  if ($("#detail-dialog").open) openDetail(id);
  showToast(wasSaved ? "Removed from your collection." : "Saved to your collection.");
}

renderFilters();
renderPlatformLinks();
render();

$("#platform-search-input").addEventListener("input", (event) => renderPlatformLinks(event.target.value));
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.view) showView(button.dataset.view);
  if (button.dataset.go) showView(button.dataset.go);
  if (button.dataset.mood) {
    state.mood = button.dataset.mood;
    render();
  }
  if (button.dataset.save) toggleSaved(button.dataset.save);
  if (button.dataset.detail) openDetail(button.dataset.detail);
  if (button.id === "add-track-button") $("#add-dialog").showModal();
  if (button.id === "see-all") showView("explore");
  if (button.hasAttribute("data-close-dialog")) button.closest("dialog").close();
});
$("#search-input").addEventListener("input", (event) => {
  state.search = event.target.value;
  render();
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    showView("explore");
    $("#search-input").focus({ preventScroll: true });
  }
});
$("#add-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const title = String(form.get("title")).trim();
  const artist = String(form.get("artist")).trim();
  const mood = String(form.get("mood"));
  const note = String(form.get("note")).trim();
  if (!title || !artist) return;
  const id = `custom-${Date.now()}`;
  const custom = { id, title, artist, mood, moodLabel: moodNames[mood] || "Your note", note };
  state.customTracks = [custom, ...state.customTracks];
  state.saved = [...new Set([...state.saved, id])];
  writeStorage("allyourmusic.custom", state.customTracks);
  writeStorage("allyourmusic.saved", state.saved);
  event.currentTarget.reset();
  $("#add-dialog").close();
  render();
  showView("saved");
  showToast("Your song has a place in your collection.");
});
