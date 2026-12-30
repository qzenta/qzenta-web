"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

interface MotionClipProps {
  /** File name in public/motion, without the extension */
  name: string;
  /** Says what the clip shows, for people who cannot see it */
  alt: string;
  /** Ends the button label: "Pause the moving picture of …" */
  about: string;
  sizes: string;
}

/**
 * A short silent clip (source in motion/).
 *
 * The page carries only a still, which is also the first frame of the clip. The video is requested once
 * a quarter of the still is on the screen, and it stops when it leaves the screen. Visitors who prefer
 * less motion keep the still.
 */
export default function MotionClip({ name, alt, about, sizes }: MotionClipProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stoppedByVisitor = useRef(false);
  const [wanted, setWanted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || typeof IntersectionObserver === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;

    const update = () => {
      if (reduced.matches) {
        setWanted(false);
        setPlaying(false);
      } else if (inView) {
        setWanted(true);
        if (!stoppedByVisitor.current) videoRef.current?.play().catch(() => {});
      } else {
        videoRef.current?.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: 0.25 }
    );
    observer.observe(box);
    reduced.addEventListener("change", update);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", update);
    };
  }, []);

  // Runs once the video exists. If a phone refuses to start it, the still stays and the button offers Play.
  useEffect(() => {
    if (wanted) videoRef.current?.play().catch(() => {});
  }, [wanted]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    stoppedByVisitor.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const Icon = playing ? Pause : Play;

  return (
    <div ref={boxRef} className="relative aspect-video overflow-hidden rounded-2xl border border-onyx-700 bg-onyx-950">
      <Image src={`/motion/${name}.webp`} alt={alt} fill sizes={sizes} className="object-cover" />
      {wanted && (
        <>
          <video
            ref={videoRef}
            src={`/motion/${name}.mp4`}
            muted
            loop
            playsInline
            disablePictureInPicture
            aria-hidden="true"
            tabIndex={-1}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={`${playing ? "Pause" : "Play"} the moving picture of ${about}`}
            className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-onyx-900/90 text-onyx-50 transition-colors hover:border-spring-400 hover:text-spring-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spring-400"
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}
