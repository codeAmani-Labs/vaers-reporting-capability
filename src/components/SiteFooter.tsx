import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-ink text-sand">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-banner-bg">
            CODEAMANI LABS LLC
          </p>
          <p className="mt-2 text-sm leading-6">
            Public capability demonstration for solicitation 75D301-26-Q-00146.
            Not a CDC product. Not official VAERS. Not past performance.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">This demo is not</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">
            <li>an Azure ATO, FISMA, or HIPAA certification claim</li>
            <li>the production VAERS system</li>
            <li>a place for real patient or reporter data</li>
          </ul>
        </div>
        <div className="text-sm leading-6">
          <Link className="underline underline-offset-2" href="/ai-use">
            AI Use Compliance
          </Link>
          <span className="px-2" aria-hidden="true">
            ·
          </span>
          <Link className="underline underline-offset-2" href="/about">
            Stack vs Azure delivery
          </Link>
          <p className="mt-3 text-sand/80">
            Emergency care: use local emergency services. This site cannot help
            in a medical emergency.
          </p>
        </div>
      </div>
    </footer>
  );
}
