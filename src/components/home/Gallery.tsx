import Image from 'next/image';
import { gallery } from '@/lib/data';

/** #FuniroFurniture collage: the design's free layout from xl up, a masonry below. */
export function Gallery() {
  return (
    <section
      className="relative mt-16 overflow-hidden pb-12 lg:mt-16 xl:h-[52rem] xl:pb-0"
      aria-labelledby="gallery-title"
      data-reveal
    >
      <div className="relative z-1 px-5 text-center">
        <p className="mb-0 text-lg leading-[1.875rem] font-semibold text-[#616161] sm:text-xl">Share your setup with</p>
        <h2 id="gallery-title" className="mb-0 text-[2rem] leading-[1.2] font-bold text-highlight sm:text-[2.5rem]">
          #FuniroFurniture
        </h2>
      </div>

      {/* xl: tiles placed where the 1440px design puts them, centred on wider screens */}
      <ul className="mt-8 mb-0 list-none columns-2 gap-4 px-5 ps-5 sm:columns-3 md:px-10 xl:mt-0 xl:columns-auto xl:p-0">
        {gallery.map((tile) => {
          const [x, y, w, h] = tile.box;
          return (
            <li
              key={tile.alt}
              className="mb-4 break-inside-avoid xl:absolute xl:top-(--y) xl:left-[calc(50%-45rem+var(--x))] xl:mb-0 xl:h-(--h) xl:w-(--w)"
              style={
                {
                  '--x': `${x / 16}rem`,
                  '--y': `${y / 16}rem`,
                  '--w': `${w / 16}rem`,
                  '--h': `${h / 16}rem`,
                } as React.CSSProperties
              }
            >
              <Image
                src={tile.image}
                alt={tile.alt}
                sizes="(min-width: 1280px) 451px, (min-width: 640px) 33vw, 50vw"
                placeholder="blur"
                className="w-full transition-transform duration-700 ease-out hover:scale-[1.03] xl:size-full xl:object-cover"
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
