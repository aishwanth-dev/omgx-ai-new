import Link from "next/link";
import LogoTrack from "@/components/site/LogoTrack";

/** Organisations served, as a self-scrolling row of client logos. */
export default function ClientMarquee() {
  return (
    <div className="relative border-y border-line bg-paper py-10" aria-label="Organisations served">
      <div className="wrap text-center">
        <p className="eyebrow text-muted">Engineering experience across</p>
        <p className="mx-auto mt-2 max-w-[40rem] text-[14px] leading-relaxed text-soft">
          Organisations OMGX AI / Bona fide Digital Services has worked with across manufacturing and public
          infrastructure.{" "}
          <Link href="/projects#heritage" className="font-medium text-blue underline-offset-4 hover:underline">
            See the delivery record →
          </Link>
        </p>
      </div>
      <LogoTrack className="mt-7" />
    </div>
  );
}
