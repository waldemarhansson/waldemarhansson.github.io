import { useEffect, useRef, useState } from 'react';

export default function BackgroundVideo({ src, priority = false, ...props }) {
  const ref = useRef(null);
  const [manual, setManual] = useState(false);

  function start(video) {
    video.muted = true;
    if (video.error) video.load();
    video.play().catch(error => {
      // Scrolling away or switching tabs can cancel a pending play().
      if (video === ref.current && error.name !== 'AbortError') setManual(true);
    });
  }

  useEffect(() => {
    const video = ref.current;
    let visible = false;

    function attach() {
      if (src && video.getAttribute('src') !== src) video.src = src;
    }

    function update() {
      if (!visible || document.hidden || !src) {
        video.pause();
        return;
      }
      attach();
      start(video);
    }

    // Scrolling to a clip takes precedence over the background queue.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      video.pause();
    };
  }, [src, priority]);

  return <>
    <video {...props} ref={ref} data-clip={src} src={priority ? src : undefined}
      preload="auto" muted loop playsInline
      onPlaying={() => setManual(false)} onError={() => setManual(true)} />
    {manual && <button className="background-play" type="button"
      aria-label={priority ? 'Play showreel' : 'Play video'}
      onClick={() => start(ref.current)}>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
        <path fill="currentColor" d="M7 3v18l15-9z" />
      </svg>
    </button>}
  </>;
}
