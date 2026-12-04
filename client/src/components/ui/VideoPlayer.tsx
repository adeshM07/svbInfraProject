import { useEffect, useRef, type VideoHTMLAttributes } from "react";
import { optimizedVideo, videoPoster } from "../../lib/cloudinary";

// Muted, looping background video that loads and plays only while it is on screen.
type VideoPlayerProps = VideoHTMLAttributes<HTMLVideoElement> & { src: string };

const VideoPlayer = ({ src, ...props }: VideoPlayerProps) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;

    // React does not put `muted` in server HTML, and browsers only autoplay muted video
    video.muted = true;

    // no automatic motion for people who ask for less of it; they get play controls instead
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return undefined;
    }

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
      suppressHydrationWarning
      {...props}
    />
  );
};

export default VideoPlayer;
