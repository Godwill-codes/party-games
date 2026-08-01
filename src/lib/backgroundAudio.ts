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
];

Two small spelling notes (iTunes search works better with correct spelling, so I fixed these): "Dominik Fike" → Dominic Fike, and "Ayra star" → Ayra Starr (with double r) — both are the artists' actual spellings.

Save the file, test locally to confirm the playlist loads and cycles through properly, then push:

powershell
git add .
git commit -m "Update background playlist with new song list"
git push

Let me know how it sounds once you click Start.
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