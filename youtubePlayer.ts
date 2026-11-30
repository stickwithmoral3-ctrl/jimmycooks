/* Minimal wrapper around the YouTube IFrame API, used as an invisible audio player. */

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (o: { videoId: string; startSeconds?: number }) => void;
  cueVideoById: (o: { videoId: string; startSeconds?: number }) => void;
  setVolume: (v: number) => void;
  destroy: () => void;
};

declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, opts: unknown) => YTPlayer; PlayerState: { ENDED: number } };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<void> | null = null;
function loadApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    s.onerror = () => reject(new Error("YouTube API failed to load"));
    document.head.appendChild(s);
  });
  return apiPromise;
}

export type YouTubeAudio = {
  play: () => void;
  pause: () => void;
  destroy: () => void;
};

/**
 * Creates a hidden player. Calls `onFail` if none of the ids can be played
 * (e.g. embedding disabled by the label, or YouTube blocked).
 */
export async function createYouTubeAudio(
  ids: string[],
  startAt: number,
  onFail: () => void
): Promise<YouTubeAudio> {
  await loadApi();

  const host = document.createElement("div");
  // Kept in the page (some browsers pause off-screen media) but invisible.
  Object.assign(host.style, {
    position: "fixed",
    bottom: "0",
    left: "0",
    width: "200px",
    height: "200px",
    opacity: "0",
    pointerEvents: "none",
    zIndex: "-1",
  });
  const mount = document.createElement("div");
  host.appendChild(mount);
  document.body.appendChild(host);

  let index = 0;
  let wantPlaying = false;
  let ready = false;
  let player: YTPlayer;

  await new Promise<void>((resolve) => {
    player = new window.YT!.Player(mount, {
      width: 200,
      height: 200,
      videoId: ids[0],
      playerVars: { start: startAt, controls: 0, playsinline: 1, rel: 0, modestbranding: 1, loop: 1, playlist: ids[0] },
      events: {
        onReady: () => {
          ready = true;
          player.setVolume(60);
          resolve();
        },
        onStateChange: (e: { data: number }) => {
          // loop the song
          if (e.data === window.YT!.PlayerState.ENDED) {
            player.loadVideoById({ videoId: ids[index], startSeconds: startAt });
          }
        },
        onError: () => {
          index += 1;
          if (index < ids.length) {
            const opts = { videoId: ids[index], startSeconds: startAt };
            if (wantPlaying) player.loadVideoById(opts);
            else player.cueVideoById(opts);
          } else {
            onFail();
          }
        },
      },
    });
    // don't hang forever if YouTube never responds
    window.setTimeout(resolve, 8000);
  });

  return {
    play: () => {
      wantPlaying = true;
      if (ready) player.playVideo();
      else onFail();
    },
    pause: () => {
      wantPlaying = false;
      if (ready) player.pauseVideo();
    },
    destroy: () => {
      try {
        player.destroy();
      } catch {
        /* noop */
      }
      host.remove();
    },
  };
}
