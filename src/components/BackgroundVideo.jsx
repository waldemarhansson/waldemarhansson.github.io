import { useEffect, useRef } from 'react';

export default function BackgroundVideo({ src, priority = false, ...props }) {
  const ref = useRef(null);


  function start(video) {
    video.muted = true;
    if (video.error) video.load();
    video.play().catch(error => {
      // Scrolling away or switching tabs can cancel a pending play().
      console.info("play rejected",error.name);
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
      onError={e => console.info("media error",e.target.error?.code)} />
  </>;
}
