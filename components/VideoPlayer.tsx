import React, { useRef, useEffect } from 'react';
import { Channel } from '../types';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';

// Extend the Window interface to include Hls and dashjs
declare global {
  interface Window {
    Hls: any;
    dashjs: any;
  }
}

// FIX: Define VideoPlayerProps interface for the component props.
interface VideoPlayerProps {
  channel: Channel;
  onClose: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ channel, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!videoRef.current) return;

    const video = videoRef.current;
    const sourceUrl = channel.url;
    let hls: any | null = null;
    let dashPlayer: any | null = null;

    if (sourceUrl.toLowerCase().includes('.mpd')) {
      // DASH stream (.mpd)
      dashPlayer = window.dashjs.MediaPlayer().create();
      dashPlayer.initialize(video, sourceUrl, true); // true for autoplay
      dashPlayer.on(window.dashjs.MediaPlayer.events.ERROR, (e: any) => {
        console.error('Fatal DASH error occurred:', e);
      });
    } else if (sourceUrl.toLowerCase().includes('.m3u8')) {
      // HLS stream (.m3u8)
      if (window.Hls && window.Hls.isSupported()) {
        hls = new window.Hls();
        hls.loadSource(sourceUrl);
        hls.attachMedia(video);
        hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
          video.play().catch(e => console.error("Autoplay was prevented:", e));
        });
        hls.on(window.Hls.Events.ERROR, (event: any, data: any) => {
          if (data.fatal) {
            console.error('Fatal HLS error occurred:', data);
          }
        });
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        // Native HLS support (e.g., Safari)
        video.src = sourceUrl;
        video.addEventListener('loadedmetadata', () => {
          video.play().catch(e => console.error("Autoplay was prevented:", e));
        });
      }
    } else {
        // Fallback for other direct video links
        video.src = sourceUrl;
        video.play().catch(e => console.error("Autoplay was prevented:", e));
    }


    return () => {
      if (hls) {
        hls.destroy();
      }
      if (dashPlayer) {
        dashPlayer.reset();
      }
      // Clean up native player
      video.src = '';
    };
  }, [channel]);

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center animate-fade-in">
       <button
        onClick={onClose}
        className="absolute top-4 left-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/80 transition-colors"
        aria-label="Back to channel grid"
      >
        <ArrowLeftIcon className="w-6 h-6" />
      </button>
      <video ref={videoRef} controls className="w-full h-full object-contain" />
    </div>
  );
};

export default VideoPlayer;
