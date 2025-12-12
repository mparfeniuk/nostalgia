const pixelFontUrl = new URL(
  "../cyrillic-pixel-7/cyrillic_pixel-7.ttf",
  import.meta.url
).href;

export function MarathonFooter() {
  return (
    <>
      <style>{`
        @font-face {
          font-family: 'CyrillicPixel7';
          src: url('${pixelFontUrl}') format('truetype');
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }
      `}</style>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10">
        <div className="bg-black/80 px-4 py-2 rounded shadow-[0_0_12px_rgba(0,0,0,0.45)] text-emerald-100 text-xs md:text-sm font-['CyrillicPixel7',_monospace] tracking-wide whitespace-nowrap flex gap-2 items-center">
          <span>Day 8. Vibe coding marathon.</span>
          <span>Author</span>
          <a
            href="https://www.linkedin.com/in/mparfeniuk/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lime-200 hover:text-lime-300 underline underline-offset-2"
          >
            Max Parfeniuk
          </a>
        </div>
      </div>
    </>
  );
}
