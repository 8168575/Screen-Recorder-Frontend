import Hls from 'hls.js';
import { useEffect, useRef } from 'react';

export function VideoPlayer({ src, title }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return undefined;

    if (src.includes('.m3u8') && Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
      return () => hls.destroy();
    }

    video.src = src;
    return undefined;
  }, [src]);

  return (
    <video
      ref={videoRef}
      className="aspect-video w-full rounded-md"
      controls
      playsInline
      preload="metadata"
      title={title}
    />
  );
}

