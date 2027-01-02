import { PMA_MEDIA } from '../data/pmaData';

interface PmaSealProps {
  className?: string;
}

/**
 * Displays the authentic Pakistan Marine Academy crest (logo_of_PMA_72f3d765.jpg).
 * Note: The supplied crest file is 307×324 px JPEG; keep crisp framing and replace
 * with a higher-resolution SVG/PNG crest asset when officially provided.
 */
export function PmaSeal({ className = 'w-24 h-24' }: PmaSealProps) {
  return (
    <div
      className={`${className} rounded-full bg-white border-2 border-academy-gold shadow-sm overflow-hidden flex items-center justify-center p-0.5 shrink-0`}
    >
      <img
        src={PMA_MEDIA.crestLogo}
        alt="Pakistan Marine Academy, Karachi official crest"
        className="w-full h-full object-contain rounded-full"
        loading="eager"
      />
    </div>
  );
}
