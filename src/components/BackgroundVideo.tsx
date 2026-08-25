import React, { useEffect, useRef, useState } from 'react';
import { ThemeMode } from '../types';

interface BackgroundVideoProps {
  theme: ThemeMode;
}

export const BackgroundVideo: React.FC<BackgroundVideoProps> = ({ theme }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoSrc, setVideoSrc] = useState<string>('/background.mp4');
  const isDark = theme === 'dark';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Force muted & playsinline for seamless autoplay on desktop & iOS/Android
    video.muted = true;
    video.defaultMuted = true;

    const playVideo = () => {
      if (video.paused) {
        const promise = video.play();
        if (promise !== undefined) {
          promise.catch(() => {
            // Autoplay waiting for user gesture
          });
        }
      }
    };

    playVideo();

    const handleUserGesture = () => {
      playVideo();
      window.removeEventListener('click', handleUserGesture);
      window.removeEventListener('touchstart', handleUserGesture);
    };

    window.addEventListener('click', handleUserGesture, { once: true });
    window.addEventListener('touchstart', handleUserGesture, { once: true });

    return () => {
      window.removeEventListener('click', handleUserGesture);
      window.removeEventListener('touchstart', handleUserGesture);
    };
  }, [videoSrc]);

  // If local /background.mp4 fails or is empty, switch to sample video stream
  const handleVideoError = () => {
    if (videoSrc !== 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-baker-kneading-dough-42408-large.mp4') {
      setVideoSrc('https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-baker-kneading-dough-42408-large.mp4');
    }
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-[-10] overflow-hidden select-none">
      {/* 
        ========================================================================
        FULL-PAGE VIDEO BACKGROUND
        Playing 'background.mp4' from /public/background.mp4 seamlessly.
        ========================================================================
      */}
      <video
        ref={videoRef}
        id="bg-video-element"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        src={videoSrc}
        onCanPlay={() => setVideoLoaded(true)}
        onLoadedData={() => setVideoLoaded(true)}
        onError={handleVideoError}
        className={`fixed inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          videoLoaded ? 'opacity-100' : 'opacity-90'
        }`}
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -2,
        }}
        poster="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1920&q=80"
      >
        <source src={videoSrc} type="video/mp4" />
        Your browser does not support HTML5 video playback.
      </video>

      {/* 
        ========================================================================
        FIXED FULL-PAGE OVERLAY TINT LAYER (z-index: -1)
        Calibrated to a balanced, softened semi-transparent wash:
          - Light Mode: Warm cream tint wash (50% opacity, subtle 1px softening)
          - Dark Mode: Deep navy tint wash (55% opacity, subtle 1.5px softening)
        Both the theme color wash layer and the underlying background video
        are distinctly and pleasantly visible.
        ========================================================================
      */}
      <div
        id="bg-overlay-tint"
        className={`fixed inset-0 transition-colors duration-500 ease-out pointer-events-none ${
          isDark
            ? 'bg-[#0E1B2F]/55 backdrop-blur-[1.5px]'
            : 'bg-[#FAF7F2]/50 backdrop-blur-[1px]'
        }`}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -1,
        }}
      />
    </div>
  );
};
