import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Film, Info, X } from 'lucide-react';
import type { CreativeWorkItem } from '../data/portfolio';

interface LightboxModalProps {
  item: CreativeWorkItem | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#04060A]/88 p-4 sm:p-6 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
        >
          <motion.div
            key="lightbox-panel"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-[820px] overflow-y-auto rounded-[22px] border border-white/[0.12] bg-[#0F1521] shadow-[0_32px_100px_rgba(0,0,0,0.8)]"
          >
            <button
              id="lightbox-close"
              type="button"
              onClick={onClose}
              aria-label="Close media preview"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-[#080B12]/85 text-[#F5F7FA] backdrop-blur-md transition-colors hover:border-[#4DA3FF]/50 hover:text-[#4DA3FF]"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div className="bg-[#080B12]">
              {item.mediaType === 'video' && item.videoUrl ? (
                <video
                  src={item.videoUrl}
                  poster={item.image}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[60vh] w-full object-contain"
                />
              ) : (
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="max-h-[62vh] w-full object-cover"
                  />
                  {item.mediaType === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#080B12]/45">
                      <div className="flex flex-col items-center gap-3 rounded-2xl border border-white/[0.14] bg-[#080B12]/85 px-6 py-4 text-center backdrop-blur-md">
                        <Film className="h-6 w-6 text-[#4DA3FF]" aria-hidden="true" />
                        <p className="text-[13px] font-medium text-[#F5F7FA]">
                          Video Preview Slot
                        </p>
                        <p className="max-w-[280px] text-[12px] text-[#9BA8BA]">
                          Add your MP4 path to <code className="text-[#4DA3FF]">videoUrl</code> in{' '}
                          <code className="text-[#C8D3E1]">src/data/portfolio.ts</code> to enable inline playback.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-medium tracking-[0.14em] uppercase">
                <span className="text-[#4DA3FF]">{item.format}</span>
                <span className="text-white/20" aria-hidden="true">
                  /
                </span>
                <span className="text-[#9BA8BA]">{item.toolHint}</span>
              </div>

              <h3
                id="lightbox-title"
                className="mt-2 font-sans text-[22px] sm:text-[26px] font-semibold text-[#F5F7FA]"
              >
                {item.title}
              </h3>

              <p className="mt-3 text-[14.5px] leading-[1.68] text-[#9BA8BA]">{item.caption}</p>

              {item.isPlaceholder && (
                <p className="mt-4 flex items-start gap-2 rounded-xl border border-white/[0.08] bg-[#080B12]/65 px-4 py-3 text-[12.5px] text-[#9BA8BA]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#4DA3FF]" aria-hidden="true" />
                  <span>
                    This preview uses a sample studio visual so layout and video lightbox interactions can be evaluated. Replace it with your own real client creatives inside{' '}
                    <code className="text-[#C8D3E1]">src/data/portfolio.ts</code>.
                  </span>
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
