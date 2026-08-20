import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About this demonstration",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="serif text-4xl">About this demonstration</h1>
      <p className="mt-4 text-lg leading-7 text-muted">
        CODEAMANI LABS LLC published this repository so evaluators of
        solicitation 75D301-26-Q-00146 can open an accessible electronic
        prototype. It is a capability demo of UX and workflow. It is not a CDC
        product, not official VAERS, and not past performance.
      </p>

      <h2 className="serif mt-10 text-2xl">Demo stack versus delivery stack</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-sand/70">
              <th scope="col" className="px-3 py-2 font-semibold">
                Concern
              </th>
              <th scope="col" className="px-3 py-2 font-semibold">
                This demo
              </th>
              <th scope="col" className="px-3 py-2 font-semibold">
                Contract delivery
              </th>
            </tr>
          </thead>
          <tbody className="text-muted">
            <tr className="border-b border-line">
              <th scope="row" className="px-3 py-2 font-semibold text-ink">
                Application
              </th>
              <td className="px-3 py-2">Next.js on Vercel</td>
              <td className="px-3 py-2">CDC Microsoft Azure</td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="px-3 py-2 font-semibold text-ink">
                Data
              </th>
              <td className="px-3 py-2">Neon Postgres (synthetic rows)</td>
              <td className="px-3 py-2">CDC-approved data services</td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="px-3 py-2 font-semibold text-ink">
                Observability
              </th>
              <td className="px-3 py-2">Sentry via env (DSN not invented)</td>
              <td className="px-3 py-2">Azure Monitor / CDC tooling</td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="px-3 py-2 font-semibold text-ink">
                Transactional email
              </th>
              <td className="px-3 py-2">Resend via env (key not invented)</td>
              <td className="px-3 py-2">CDC-approved messaging</td>
            </tr>
            <tr>
              <th scope="row" className="px-3 py-2 font-semibold text-ink">
                Edge helper
              </th>
              <td className="px-3 py-2">One Cloudflare Worker</td>
              <td className="px-3 py-2">Azure Front Door / WAF as directed</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="serif mt-10 text-2xl">Claims this demo does not make</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
        <li>No Azure Authority to Operate, FISMA, or HIPAA certification</li>
        <li>No 8(a), WOSB, SDVOSB, or HUBZone representation on this site</li>
        <li>No invented customers, awards, or past performance</li>
        <li>No production domain is published from this first cut</li>
      </ul>
      <p className="mt-6 text-sm">
        See also the{" "}
        <Link className="font-semibold text-teal underline underline-offset-2" href="/ai-use">
          AI Use Compliance
        </Link>{" "}
        page and the repository README for connect steps.
      </p>
    </div>
  );
}
