import { useEffect, useRef } from "react";
import { optimizedVideo, videoPoster } from "../../lib/cloudinary";

// Muted, looping background video that loads and plays only while it is on screen.
const VideoPlayer = ({ src, ...props }) => {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;

    // play() rejects if the browser blocks it; the poster stays visible then.
    const play = () => video.play()?.catch(() => {});

    if (!("IntersectionObserver" in window)) {
      play();
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) play();
      else video.pause();
    });
    observer.observe(video);

    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      src={optimizedVideo(src)}
      poster={videoPoster(src)}
      preload="none"
      loop
      muted
      playsInline
      {...props}
    />
  );
};

export default VideoPlayer;
