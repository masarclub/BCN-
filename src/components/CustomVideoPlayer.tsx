import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
// @ts-ignore - Plyr typing has no default export in this specific environment setup
import Plyr from 'plyr';
import 'plyr/dist/plyr.css';
import { ArrowRight, Loader2, Play } from 'lucide-react';

interface CustomVideoPlayerProps {
  src: string;
  title: string;
  onClose: () => void;
  initialTime?: number;
  onProgress?: (currentTime: number, duration: number) => void;
  isTrailer?: boolean;
}

export default function CustomVideoPlayer({ src, title, onClose, initialTime, onProgress, isTrailer = false }: CustomVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<Plyr | null>(null);
  const onProgressRef = useRef(onProgress);
  const hasSetInitialTimeRef = useRef(false);
  const hasStartedPlayingRef = useRef(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isFirstPlay, setIsFirstPlay] = useState(false);
  const [isControlsVisible, setIsControlsVisible] = useState(true);

  useEffect(() => {
    onProgressRef.current = onProgress;
  }, [onProgress]);

  // Check if the URL is a YouTube URL
  const getYouTubeId = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const youtubeId = getYouTubeId(src);

  const [isPlaying, setIsPlaying] = useState(false);
  const [showTrailerOverlay, setShowTrailerOverlay] = useState(true);

  useEffect(() => {
    if (!isTrailer || !isPlaying) return;
    const timer = setTimeout(() => setShowTrailerOverlay(false), 3000);
    return () => clearTimeout(timer);
  }, [isTrailer, isPlaying]);

  useEffect(() => {
    if ((isTrailer && youtubeId) || !containerRef.current) return;
    
    // Clear container
    containerRef.current.innerHTML = '';
    setIsLoading(true);
    hasStartedPlayingRef.current = false;
    
    let element: HTMLElement;

    if (youtubeId) {
      element = document.createElement('div');
      element.className = 'plyr__video-embed';
      element.setAttribute('data-plyr-provider', 'youtube');
      element.setAttribute('data-plyr-embed-id', youtubeId);
      containerRef.current.appendChild(element);
    } else {
      element = document.createElement('video');
      element.setAttribute('playsinline', '');
      element.setAttribute('crossorigin', 'anonymous');
      
      const source = document.createElement('source');
      source.src = src;
      source.type = 'video/mp4';
      element.appendChild(source);
      containerRef.current.appendChild(element);
    }

    const player = new Plyr(element, {
      autoplay: true,
      clickToPlay: false,
      youtube: {
        noCookie: true, // Use no-cookie domain to prevent iframe restrictions
        rel: 0,
        showinfo: 0,
        iv_load_policy: 3,
        modestbranding: 1
      },
      controls: [
        'play-large', 'play', 'progress', 'current-time', 'duration', 'mute', 'volume', 'captions', 'settings', 'pip', 'airplay', 'fullscreen'
      ],
      settings: ['captions', 'quality', 'speed', 'loop'],
      i18n: {
        restart: 'إعادة',
        rewind: 'إرجاع {seektime}s',
        play: 'تشغيل',
        pause: 'إيقاف مؤقت',
        fastForward: 'تقديم {seektime}s',
        seek: 'تقديم/تأخير',
        seekLabel: '{currentTime} من {duration}',
        played: 'تم التشغيل',
        buffered: 'مخزن',
        currentTime: 'الوقت الحالي',
        duration: 'المدة',
        volume: 'الصوت',
        mute: 'كتم الصوت',
        unmute: 'إلغاء الكتم',
        enableCaptions: 'تفعيل الترجمة',
        disableCaptions: 'إيقاف الترجمة',
        download: 'تحميل',
        enterFullscreen: 'ملء الشاشة',
        exitFullscreen: 'خروج من ملء الشاشة',
        frameTitle: 'مشغل {title}',
        captions: 'الترجمة',
        settings: 'الإعدادات',
        menuBack: 'الرجوع',
        speed: 'السرعة',
        normal: 'عادي',
        quality: 'الجودة',
        loop: 'تكرار',
        start: 'البداية',
        end: 'النهاية',
        all: 'الكل',
        reset: 'إعادة تعيين',
        disabled: 'إيقاف',
        enabled: 'مفعل',
        advertisement: 'إعلان',
      }
    });

    playerRef.current = player;
    hasSetInitialTimeRef.current = false;

    const setTimeSafe = () => {
      if (initialTime && initialTime > 0 && !hasSetInitialTimeRef.current) {
        try {
          const isYouTube = !!youtubeId;
          const isReadyToSeek = isYouTube 
            ? (player.duration && player.duration > 0)
            : ((player as any).media && (player as any).media.readyState >= 1);

          if (isReadyToSeek) {
            player.currentTime = initialTime;
            hasSetInitialTimeRef.current = true;
            console.log(`[Player] Successfully restored playback position to: ${initialTime}s`);
          } else {
            // Attempt early seek anyway, but don't set the ref to true so we retry
            player.currentTime = initialTime;
          }
        } catch (e) {
          console.warn("Seeking initialTime failed:", e);
        }
      }
    };

    player.on('timeupdate', () => {
      if (onProgressRef.current && typeof player.currentTime === 'number' && typeof player.duration === 'number') {
        onProgressRef.current(player.currentTime, player.duration);
      }
    });

    player.on('loadedmetadata', () => {
      setTimeSafe();
    });

    player.on('loadeddata', () => {
      setTimeSafe();
    });

    player.on('waiting', () => setIsLoading(true));
    player.on('playing', () => {
      setIsLoading(false);
      setTimeSafe();
      if (!hasStartedPlayingRef.current) {
        hasStartedPlayingRef.current = true;
        setIsFirstPlay(true);
        setIsControlsVisible(true);
        setTimeout(() => {
          setIsFirstPlay(false);
          setIsControlsVisible(false);
        }, 3000);
      }
    });
    player.on('canplay', () => {
      setIsLoading(false);
      setTimeSafe();
    });
    player.on('pause', () => setIsLoading(false));

    player.on('ready', () => {
       setIsLoading(false);
       setTimeSafe();
       
       // Force play on startup unmuted, if blocked retry muted
       setTimeout(() => {
         try {
           const playPromise = player.play();
           if (playPromise && typeof playPromise.catch === 'function') {
             playPromise.catch((err: any) => {
                if (err.name !== "AbortError") console.warn("Autoplay with sound prevented, falling back to muted autoplay:", err);
               player.muted = true;
               try {
                 const retryPromise = player.play();
                 if (retryPromise && typeof retryPromise.catch === 'function') {
                    retryPromise.catch((e: any) => { if (e.name !== "AbortError") console.error("Muted play failed as well:", e); });
                 }
               } catch (retryErr) {
                 console.error("Muted play threw sync error:", retryErr);
               }
             });
           }
         } catch (err) {
           console.warn("Initial play call threw sync error:", err);
         }
       }, 100);
    });

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [youtubeId, src, isTrailer, isPlaying]);

  // Handle custom mouse movement to show controls on desktop hover
  useEffect(() => {
    if (isTrailer) return;
    let timeout: NodeJS.Timeout;
    
    const handleMouseMove = () => {
      // Only trigger auto show-then-hide if player is active and playing
      if (playerRef.current && playerRef.current.playing) {
        setIsControlsVisible(true);
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          setIsControlsVisible(false);
        }, 3000);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      clearTimeout(timeout);
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [isTrailer]);

  const lastToggleTimeRef = useRef(0);

  const handleContainerClick = (e: React.MouseEvent | React.TouchEvent) => {
    // Prevent toggling if clicked on controls, menus, links, or buttons
    const target = e.target as HTMLElement;
    if (
      target.closest('.plyr__controls') || 
      target.closest('button') || 
      target.closest('.plyr__menu') ||
      target.closest('a')
    ) {
      return;
    }
    
    const now = Date.now();
    if (now - lastToggleTimeRef.current < 300) {
      return;
    }
    lastToggleTimeRef.current = now;
    setIsControlsVisible(prev => !prev);
  };

  const mainColor = isTrailer ? '#F2BC06' : '#2563eb';

  if (isTrailer && youtubeId) {
    if (!isPlaying) {
      return (
        <div className="w-full h-full relative" dir="rtl">
          <img 
            src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`} 
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={() => setIsPlaying(true)}
              className="w-20 h-20 rounded-full bg-[#F2BC06] flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
            >
              <Play size={40} className="text-white fill-white" />
            </button>
          </div>
          {/* Header to allow exiting even if not playing */}
          <div className="absolute top-0 inset-x-0 bg-gradient-to-b from-black/80 to-transparent p-4 md:p-6 flex items-center justify-between z-[100]">
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/20 border border-white/20 flex items-center justify-center hover:bg-white/40 text-white transition-all active:scale-95 shadow-lg"
                title="رجوع"
              >
                <ArrowRight size={20} />
              </button>
          </div>
        </div>
      );
    }
    return (
      <div className="w-full h-full relative" dir="rtl">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        {/* Absolute Header Overlay */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: showTrailerOverlay ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          className="absolute top-0 inset-x-0 bg-gradient-to-b from-black/80 to-transparent p-4 md:p-6 flex items-center justify-between z-[100]"
        >
          <div className="flex items-center gap-3">
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/20 border border-white/20 flex items-center justify-center hover:bg-white/40 text-white transition-all active:scale-95 shadow-lg"
              title="رجوع"
            >
              <ArrowRight size={20} />
            </button>
            <div className="text-right">
              <h2 className="text-sm md:text-base font-black text-white line-clamp-1 drop-shadow-md">{title}</h2>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div 
      className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden cursor-pointer" 
      dir="rtl"
      onClickCapture={handleContainerClick}
      onTouchEndCapture={handleContainerClick}
    >
      <style>{`
        :root {
          --plyr-color-main: ${mainColor};
        }
        
        /* Full height overrides */
        .plyr-container {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .plyr-container .plyr {
          flex: 1;
          height: 100%;
          width: 100%;
        }
        .plyr-container .plyr__video-wrapper {
          height: 100%;
          background: #000;
        }
        .plyr-container video, .plyr-container iframe {
          object-fit: contain;
          width: 100%;
          height: 100%;
        }
        
        /* Adjusting progress bar size compared to volume */
        .plyr__progress {
          flex: 10 !important; /* Make progress bar take much more space */
        }
        
        /* Mobile vs Desktop volume control */
        @media (max-width: 768px) {
          /* Hide volume slider on mobile, keep only mute button */
          .plyr__volume input[type="range"] {
            display: none !important;
          }
          .plyr__volume {
            max-width: 32px !important;
            min-width: 32px !important;
          }
        }

        /* Force controls visibility directly by state, even if loader is active */
        .plyr__controls {
          opacity: ${isControlsVisible ? '1' : '0'} !important;
          visibility: ${isControlsVisible ? 'visible' : 'hidden'} !important;
          pointer-events: ${isControlsVisible ? 'auto' : 'none'} !important;
          transition: opacity 0.25s ease-in-out, visibility 0.25s ease-in-out, transform 0.25s ease-in-out !important;
          transform: translateY(${isControlsVisible ? '0' : '100%'}) !important;
        }
        
        .plyr__play-large {
          opacity: ${isControlsVisible && !isLoading ? '1' : '0'} !important;
          visibility: ${isControlsVisible && !isLoading ? 'visible' : 'hidden'} !important;
          pointer-events: ${isControlsVisible && !isLoading ? 'auto' : 'none'} !important;
          transition: opacity 0.25s ease-in-out, visibility 0.25s ease-in-out !important;
        }
      `}</style>
      
      {/* Absolute Header Overlay */}
      <div 
        className={`absolute top-0 inset-x-0 bg-gradient-to-b from-black/80 to-transparent p-4 md:p-6 flex items-center justify-between z-[100] transition-opacity duration-300 ${
          isControlsVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-3">
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/20 border border-white/20 flex items-center justify-center hover:bg-white/40 text-white transition-all active:scale-95 shadow-lg"
            title="رجوع"
          >
            <ArrowRight size={20} />
          </button>
          <div className="text-right">
            <h2 className="text-sm md:text-base font-black text-white line-clamp-1 drop-shadow-md">{title}</h2>
          </div>
        </div>
      </div>

      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-[90] pointer-events-none transition-opacity">
          <Loader2 size={48} className="animate-spin drop-shadow-lg" style={{ color: mainColor }} />
        </div>
      )}

      <div className="plyr-container" ref={containerRef}>
        {/* Plyr will be injected here */}
      </div>
    </div>
  );
}
