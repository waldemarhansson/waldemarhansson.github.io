import { useEffect, useRef } from 'react';

function buffered(video) {
  const ranges = video.buffered;
  return Number.isFinite(video.duration) && ranges.length === 1 &&
    ranges.start(0) < 0.1 && ranges.end(0) >= video.duration - 0.1;
}

// BackgroundVideo handles playback. Here we manage bandwidth for the page.
export default function useVideoQueue(layout) {
  const container = useRef(null);
  useEffect(() => {
    const videos = Array.from(container.current.querySelectorAll('video[data-clip]'));
    // Observe the native reel only to defer speculative loads. Never pause or detach it.
    const reel = document.querySelector('#section0 video');
    const observedVideos = reel ? [reel, ...videos] : videos;
    const visible = new Set();
    const events = ['loadedmetadata', 'progress', 'suspend', 'canplaythrough', 'error'];
    let start = 0;
    let observed = false;

    function advance() {
      if (!observed || document.hidden || navigator.connection?.saveData) return;
      for (const video of visible) {
        if (!video.error && !buffered(video)) return;
      }
      // Continue downwards from the current view, never jumping back to the top.
      for (const video of videos.slice(start)) {
        if (video.error || buffered(video)) continue;
        if (!video.hasAttribute('src')) video.src = video.dataset.clip;
        // A browser may suspend an offscreen preload before reaching the end.
        if (video.networkState === video.NETWORK_IDLE && video.readyState >= 3) continue;
        break;
      }
    }

    const observer = new IntersectionObserver(entries => {
      observed = true;
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      if (visible.size) {
        start = Math.max(0, videos.findIndex(video => visible.has(video)));
        // A pause alone does not stop a pending network request. Preserve
        // completed clips, but release unfinished downloads outside the view.
        if ([...visible].some(video => !buffered(video) && !video.error)) {
          for (const video of videos) {
            if (visible.has(video) || !video.hasAttribute('src') || buffered(video) || video.error) continue;
            video.pause();
            video.removeAttribute('src');
            video.load();
          }
        }
      }
      advance();
    });
    for (const video of observedVideos) {
      observer.observe(video);
      for (const event of events) video.addEventListener(event, advance);
    }
    document.addEventListener('visibilitychange', advance);
    return () => {
      observer.disconnect();
      for (const video of observedVideos) {
        for (const event of events) video.removeEventListener(event, advance);
      }
      document.removeEventListener('visibilitychange', advance);
    };
  }, [layout]);
  return container;
}
