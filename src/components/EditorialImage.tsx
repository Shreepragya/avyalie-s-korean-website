import React, {useState} from 'react';
import {SITE_CONFIG} from '../config/siteConfig';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  isInstructorPortrait?: boolean;
  caption?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  isInstructorPortrait = false,
  caption,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`group relative overflow-hidden ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={isInstructorPortrait ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${imgClassName}`}
        />
      ) : isInstructorPortrait ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-between bg-[#FAF8F2] p-6 text-center changsal-grid border border-[#DFD8CA]"
        >
          <div className="flex w-full items-center justify-between border-b border-[#DFD8CA] pb-3 text-[11px] tracking-widest uppercase text-[#555851]">
            <span>Instructor Portrait</span>
            <span className="font-kr">한복</span>
          </div>

          <div className="my-auto flex flex-col items-center gap-4 px-2 py-6">
            {/* Traditional Korean Red Stamp (낙관) Motif */}
            <div className="flex h-20 w-20 items-center justify-center border-2 border-[#A64B3C] bg-[#FAF8F2] p-2">
              <span className="font-kr text-lg font-semibold leading-tight tracking-widest text-[#A64B3C]">
                아뱔리
                <br />
                한국어
              </span>
            </div>
            <div className="space-y-1.5">
              <p className="font-serif text-xl font-semibold text-[#252723]">
                {SITE_CONFIG.instructorName}
              </p>
              <p className="text-xs leading-relaxed text-[#555851] max-w-[24ch]">
                Korean Language Educator
              </p>
            </div>
          </div>

          <div className="w-full border-t border-[#DFD8CA] pt-3 text-[11px] text-[#555851]">
            TOPIK Level 6 · PhD Scholar in Korean Education
          </div>
        </div>
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-[#EBE5D8] p-6 text-center changsal-grid"
        >
          <span className="font-kr text-2xl text-[#345747]">한국 문화</span>
          <p className="mt-2 font-serif text-base text-[#252723]">{alt}</p>
        </div>
      )}

      {caption && (
        <figcaption className="mt-2.5 font-serif text-xs italic text-[#555851]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
