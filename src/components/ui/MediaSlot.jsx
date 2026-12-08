import { getGallery, getMedia } from '@/lib/data';
import { cn } from '@/lib/utils';

const ratios = {
  default: 'aspect-[4/3]',
  wide: 'aspect-video',
  tall: 'aspect-[3/4]',
  square: 'aspect-square',
  none: '',
};

/**
 * Shows a real photo or video when gallery.json has a `src` for this key,
 * otherwise a clearly labelled placeholder (same behaviour as the prototype MEDIA object).
 */
export default function MediaSlot({
  mediaKey,
  ratio = 'default',
  variant = 'light',
  className,
  compact = false,
}) {
  const m = getMedia(mediaKey);
  const { placeholderNote, videoBadge } = getGallery();
  const has = Boolean(m.src);

  return (
    <div
      className={cn(
        'relative grid place-items-center overflow-hidden rounded-[18px] text-center font-bold',
        ratios[ratio],
        has
          ? 'border-0'
          : variant === 'dark'
            ? 'border-2 border-dashed border-white/35 bg-white/[.08] text-white'
            : 'border-2 border-dashed border-[#8FC9AA] bg-[repeating-linear-gradient(45deg,#E7F6EE,#E7F6EE_12px,#DDEFE6_12px,#DDEFE6_24px)] text-deep',
        className,
      )}
    >
      {has && m.type === 'video' ? (
        <>
          <video
            className="absolute inset-0 h-full w-full object-cover"
            controls
            playsInline
            preload="metadata"
            poster={m.poster || undefined}
            src={m.src}
            aria-label={m.label}
          />
          <span className="absolute left-2.5 top-2.5 rounded-full bg-[#E5484D] px-2.5 py-1 text-[.72rem] font-extrabold tracking-[.08em] text-white">
            {videoBadge}
          </span>
        </>
      ) : has ? (
        <>
          <img
            className="absolute inset-0 h-full w-full object-cover"
            src={m.src}
            alt={m.label}
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-b from-transparent to-ink/80 px-3.5 pb-3 pt-6 text-left text-[.92rem] font-semibold text-white">
            {m.label}
          </div>
        </>
      ) : (
        <div
          className={cn('leading-[1.35]', compact ? 'p-1.5 text-[.72rem]' : 'p-3.5 text-[.88rem]')}
        >
          <b className={cn('block', compact ? 'text-[.8rem]' : 'text-base')}>{m.label}</b>
          {m.hint}
          {!compact && (
            <small
              className={cn(
                'mt-1 block font-medium',
                variant === 'dark' ? 'text-sage-light' : 'text-muted',
              )}
            >
              {placeholderNote}
            </small>
          )}
        </div>
      )}
    </div>
  );
}
