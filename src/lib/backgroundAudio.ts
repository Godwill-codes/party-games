let audioEl: HTMLAudioElement | null = null;
let playlist: string[] = [];
let currentIndex = 0;

async function fetchPreviewUrl(query: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=1`
    );
    const data = await res.json();
    return data.results?.[0]?.previewUrl ?? null;
  } catch {
    return null;
  }
}

export async function loadPlaylist() {
const queries = [
  "konnichiwa future",
  "lil demon future",
  "kante davido",
  "fountains drake",
  "best time brent faiyaz",
  "whatever she wants bryson tiller",
  "3 nights dominic fike",
  "babydoll dominic fike",
  "love me lil wayne",
  "sability ayra starr",
  "love songs kaash paige",
  "one dance drake",
  "dnd rema",
  "woman rema",
  "charm rema",
  "red potion rema",
  "gbona burna boy",
  "commas ayra starr",
  "making promises lithe",
  "like we wrote lithe",
  "444 lithe",
  "signs lithe",
  "i need lithe",
  "cannonball lithe",
  "touch tight lithe",
  "which one drake",
  "headlines drake",
  "ran to atlanta drake",
  "hours in silence drake",
  "whisper my name drake",
  "fair trade drake",
  "i know travis scott",
  "knife talk drake",
  "nokia drake",
  "way 2 sexy drake",
  "rich flex drake",
  "wants and needs drake",
  "teenage fever drake",
  "marvins room drake",
  "signs drake",
  "what you is youngboy never broke again",
  "wont step on me youngboy never broke again",
  "slippery migos",
  "jealousy offset",
  "low life future",
  "cinderella future",
  "ice attack future",
  "ski future",
  "money on money future",
  "me or sum future",
  "flex up lil yachty",
  "private landing don toliver",
  "u selling dope future",
  "f my bm moneybagg yo",
  "time today moneybagg yo",
  "mo chicken bossman dlow",
  "do it again nle choppa",
  "watch me now ndotz nle choppa",
  "stamina ugly andz",
  "nyash nsg",
  "roadblock nsg",
  "make no sense youngboy never broke again",
  "need it migos",
  "stop breathing playboi carti",
  "runnin 21 savage",
  "homecoming lil uzi vert",
  "love sosa chief keef",
  "kills chief keef",
  "bop dababy",
  "gimme a reason dababy",
  "fwu don toliver",
  "magic johnson ian",
  "stuff lil baby",
  "outfit lil baby",
  "woah lil baby",
  "pardon me lil yachty",
  "over the top smiley drake",
  "wine and dine youngboy never broke again",
  "by design kid cudi",
  "escapism fimi remaya",
  "sin ashes to eden",
];

  const results = await Promise.all(queries.map(fetchPreviewUrl));
  playlist = results.filter((url): url is string => url !== null);

  if (playlist.length === 0) return;

  audioEl = new Audio(playlist[0]);
  audioEl.addEventListener("ended", playNext);
}

function playNext() {
  if (!audioEl || playlist.length === 0) return;
  currentIndex = (currentIndex + 1) % playlist.length;
  audioEl.src = playlist[currentIndex];
  audioEl.play();
}

export function startPlaying() {
  audioEl?.play();
}