import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Privacy — Your Answers Never Leave Your Device",
  description:
    "The Noēsis IQ test is private by design: no account, no email, and your answers are scored entirely in your browser. Read our plain-language privacy policy.",
  alternates: alternates("/privacy"),
};

export default function Privacy() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Privacy
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
        Private by design
      </h1>
      <p className="mt-4 text-lg text-ink-soft">
        We built {site.name} so you can find your number without handing over
        your identity. Here&apos;s the whole policy in plain English.
      </p>

      <div className="mt-10 space-y-7 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink">
        <div>
          <h2>No account, no email</h2>
          <p className="mt-2">
            You never create an account or enter an email address to take the
            test or to see your full results. There is nothing to sign up for.
          </p>
        </div>
        <div>
          <h2>Your answers stay on your device</h2>
          <p className="mt-2">
            The test is scored entirely in your browser using JavaScript. Your
            individual answers and your score are <strong>not</strong> sent to or
            stored on our servers.
          </p>
        </div>
        <div>
          <h2>What we don&apos;t do</h2>
          <p className="mt-2">
            We don&apos;t sell data, we don&apos;t run a hidden subscription, and
            we don&apos;t paywall your result. We set no cookies for statistics either.
          </p>
        </div>
        <div>
          <h2>We count visits, not people</h2>
          <p className="mt-2">
            Our server counts how often a page is opened and actually used, a test is started or finished, and the share button is pressed. We store only the date, the page, whether it was a phone or a computer, and which website the visit came from. For the quick test we also count how many people get 0, 1, 2 and up to 10 right, so we can adjust the scale. IP address and answers are not included, so we cannot see who got what. We store nothing on your device to count.
          </p>
        </div>
        <div>
          <h2>Sharing is your choice</h2>
          <p className="mt-2">
            If you tap &ldquo;Challenge a friend&rdquo;, we make a link with your
            IQ score in the address. It only goes out if <em>you</em> send it.
            Anyone who opens it loads a page with that score from our server,
            but your name and answers are never included.
          </p>
        </div>
        <div>
          <h2>Contact</h2>
          <p className="mt-2">
            Questions about privacy? Email{" "}
            <a href="mailto:hei@norprog.no" className="font-semibold text-violet underline">
              hei@norprog.no
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
