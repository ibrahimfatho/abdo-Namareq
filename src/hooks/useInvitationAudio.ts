import { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  extractYouTubeVideoId,
  getAudioSourceType,
} from '../utils/invitation';
import { WeddingMusicSynth } from '../utils/weddingSynth';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
  getIframe?: () => HTMLIFrameElement;
}

interface YTNamespace {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onError?: (event: { data: number }) => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window'));
  }
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    const timeout = window.setTimeout(() => {
      reject(new Error('YouTube IFrame API load timeout'));
    }, 10000);

    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeout);
      if (prevCallback) {
        try {
          prevCallback();
        } catch {
          // Ignore prior callback errors
        }
      }
      if (window.YT && typeof window.YT.Player === 'function') {
        resolve(window.YT);
      } else {
        reject(new Error('YT.Player unavailable'));
      }
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src*="youtube.com/iframe_api"]',
    );
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        window.clearTimeout(timeout);
        ytApiPromise = null;
        reject(new Error('Failed to load YouTube API script'));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

export function useInvitationAudio(audioUrl: string) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [ytFailed, setYtFailed] = useState(false);

  const playerSlotId = useId().replace(/:/g, '');
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const wantPlayRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<WeddingMusicSynth | null>(null);

  const sourceType = getAudioSourceType(audioUrl);
  const youtubeVideoId = extractYouTubeVideoId(audioUrl);

  const getSynth = useCallback(() => {
    if (!synthRef.current) {
      synthRef.current = new WeddingMusicSynth();
    }
    return synthRef.current;
  }, []);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  // Reset YouTube failure flag whenever the user changes audioUrl
  useEffect(() => {
    setYtFailed(false);
  }, [audioUrl]);

  // Mount & manage YouTube IFrame Player whenever a YouTube URL is configured
  useEffect(() => {
    if (sourceType !== 'youtube' || !youtubeVideoId || ytFailed) {
      return undefined;
    }

    let cancelled = false;
    ytReadyRef.current = false;

    const mountPlayer = async () => {
      try {
        const YT = await loadYouTubeIframeApi();
        if (cancelled || !ytContainerRef.current) return;

        // Clean container before mounting fresh player
        ytContainerRef.current.innerHTML = '';
        const hostEl = document.createElement('div');
        hostEl.id = `yt-player-${playerSlotId}`;
        ytContainerRef.current.appendChild(hostEl);

        const player = new YT.Player(hostEl, {
          height: '200',
          width: '200',
          videoId: youtubeVideoId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            playlist: youtubeVideoId,
            playsinline: 1,
            modestbranding: 1,
            rel: 0,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (ev) => {
              if (cancelled) return;
              ytReadyRef.current = true;
              const iframe = ev.target.getIframe?.();
              if (iframe) {
                iframe.setAttribute(
                  'allow',
                  'autoplay; encrypted-media; picture-in-picture',
                );
              }
              if (wantPlayRef.current) {
                try {
                  ev.target.unMute();
                  ev.target.setVolume(85);
                  ev.target.playVideo();
                } catch {
                  // Fallback watchdog will handle if needed
                }
              }
            },
            onStateChange: (ev) => {
              if (cancelled) return;
              // 1 = PLAYING, 2 = PAUSED, 0 = ENDED, 3 = BUFFERING
              if (ev.data === 1) {
                clearFallbackTimer();
                getSynth().stop();
                setIsPlaying(true);
              } else if (ev.data === 3) {
                // Buffering: extend watchdog slightly while loading
                clearFallbackTimer();
              } else if (ev.data === 0) {
                // Seamless loop guarantee
                if (wantPlayRef.current) {
                  try {
                    ev.target.playVideo();
                  } catch {
                    setIsPlaying(false);
                  }
                }
              } else if (ev.data === 2 && !wantPlayRef.current) {
                setIsPlaying(false);
              }
            },
            onError: () => {
              if (cancelled) return;
              clearFallbackTimer();
              setYtFailed(true);
              if (wantPlayRef.current) {
                const started = getSynth().start();
                setIsPlaying(started);
              }
            },
          },
        });

        ytPlayerRef.current = player;
      } catch {
        if (!cancelled) {
          setYtFailed(true);
          if (wantPlayRef.current) {
            const started = getSynth().start();
            setIsPlaying(started);
          }
        }
      }
    };

    void mountPlayer();

    return () => {
      cancelled = true;
      clearFallbackTimer();
      ytReadyRef.current = false;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore YT teardown errors
        }
        ytPlayerRef.current = null;
      }
    };
  }, [
    sourceType,
    youtubeVideoId,
    ytFailed,
    playerSlotId,
    clearFallbackTimer,
    getSynth,
  ]);

  // Mount & manage native HTMLAudioElement when direct audio URL / uploaded file is used
  useEffect(() => {
    if (sourceType !== 'audio') {
      if (htmlAudioRef.current) {
        htmlAudioRef.current.pause();
        htmlAudioRef.current = null;
      }
      return undefined;
    }

    const audio = new Audio(audioUrl);
    audio.loop = true;
    audio.volume = 0.85;
    audio.preload = 'auto';
    audio.setAttribute('playsinline', 'true');
    htmlAudioRef.current = audio;

    const handleEnded = () => {
      if (wantPlayRef.current) {
        audio.currentTime = 0;
        audio.play().catch(() => undefined);
      }
    };
    const handlePause = () => {
      if (!wantPlayRef.current) {
        setIsPlaying(false);
      }
    };
    const handlePlay = () => {
      setIsPlaying(true);
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);

    if (wantPlayRef.current) {
      audio.play().catch(() => {
        const started = getSynth().start();
        setIsPlaying(started);
      });
    }

    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
      audio.pause();
      htmlAudioRef.current = null;
    };
  }, [sourceType, audioUrl, getSynth]);

  // Cleanup synth on unmount
  useEffect(() => {
    return () => {
      clearFallbackTimer();
      synthRef.current?.destroy();
    };
  }, [clearFallbackTimer]);

  /**
   * Call synchronously inside a click/tap handler (e.g. "اضغط لفتح الدعوة" or
   * the floating music button) so mobile Safari/Chrome allow immediate playback.
   */
  const play = useCallback(() => {
    wantPlayRef.current = true;
    clearFallbackTimer();
    getSynth().unlock();

    if (sourceType === 'youtube' && youtubeVideoId && !ytFailed) {
      setIsPlaying(true);
      const player = ytPlayerRef.current;
      if (player && ytReadyRef.current) {
        try {
          player.unMute();
          player.setVolume(85);
          player.playVideo();
        } catch {
          // Handled by fallback watchdog below
        }
      }

      // Resilience watchdog: if YouTube fails to enter PLAYING state (e.g. blocked
      // network or embedded restriction), automatically activate warm synth music
      // so the guest still hears wedding music.
      fallbackTimerRef.current = window.setTimeout(() => {
        if (!wantPlayRef.current) return;
        const state = ytPlayerRef.current?.getPlayerState?.();
        if (state !== 1 && state !== 3) {
          getSynth().start();
          setIsPlaying(true);
        }
      }, 3800);
      return;
    }

    if (sourceType === 'audio' && htmlAudioRef.current) {
      getSynth().stop();
      setIsPlaying(true);
      htmlAudioRef.current.play().catch(() => {
        if (wantPlayRef.current) {
          const started = getSynth().start();
          setIsPlaying(started);
        }
      });
      return;
    }

    // Built-in polyphonic romantic wedding music synth
    const started = getSynth().start();
    setIsPlaying(started);
  }, [sourceType, youtubeVideoId, ytFailed, clearFallbackTimer, getSynth]);

  const pause = useCallback(() => {
    wantPlayRef.current = false;
    clearFallbackTimer();

    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // Ignore pause errors
      }
    }
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause();
    }
    getSynth().stop();
    setIsPlaying(false);
  }, [clearFallbackTimer, getSynth]);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  return {
    isPlaying,
    play,
    pause,
    toggle,
    ytContainerRef,
    activeSource: ytFailed ? 'synth' : sourceType,
  };
}
