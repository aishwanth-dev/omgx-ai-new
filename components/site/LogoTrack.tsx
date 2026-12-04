import { CLIENTS, CLIENT_LOGOS } from "@/lib/site";

/**
 * Client logos scrolling sideways on their own. Each logo sits on a white tile so
 * marks with different backgrounds read as one consistent row. Names are kept in a
 * screen-reader list; wordmarks are used only if a logo file is missing.
 */
export default function LogoTrack({ className = "" }: { className?: string }) {
  const row = [...CLIENTS, ...CLIENTS];
  return (
    <>
      <ul className="sr-only">
        {CLIENTS.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <div
        className={`marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}
        aria-hidden="true"
      >
        <div className="marquee-track items-center py-1">
          {row.map((c, i) => {
            const logo = CLIENT_LOGOS[c];
            return (
              <span
                key={`${c}-${i}`}
                className="mr-3 inline-flex h-[72px] w-[176px] shrink-0 items-center justify-center rounded-[14px] bg-white px-5 shadow-[0_0_0_1px_rgba(10,18,34,0.07),0_1px_2px_rgba(6,19,38,0.05)] sm:w-[196px]"
              >
                {logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={logo.src}
                    alt=""
                    height={logo.h}
                    loading="lazy"
                    decoding="async"
                    style={{ height: logo.h }}
                    className="w-auto max-w-[136px] object-contain"
                  />
                ) : (
                  <span className="text-[15px] font-semibold tracking-[-0.015em] text-ink/75">{c}</span>
                )}
              </span>
            );
          })}
        </div>
      </div>
    </>
  );
}
