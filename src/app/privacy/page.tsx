import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Soham Dasgupta",
  description:
    "How my personal, self-hosted Executor instance handles Google user data.",
  alternates: {
    canonical: "/privacy",
  },
};

const LAST_UPDATED = "December 6, 2026";
const CONTACT_EMAIL = "soham1.dasgupta@gmail.com";

const linkClass =
  "text-primary underline underline-offset-4 hover:text-primary/80 transition-colors";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      <main className="mx-auto max-w-3xl px-6 py-24 md:py-32">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          ← Back home
        </Link>

        <header className="mt-12 mb-16">
          <h1 className="text-5xl md:text-6xl font-serif font-medium tracking-tight mb-6">
            Privacy Policy
          </h1>
          <div className="h-1 w-24 bg-primary mb-6" />
          <p className="text-sm text-muted-foreground">
            Last updated: {LAST_UPDATED}
          </p>
        </header>

        <div className="space-y-12 text-lg leading-relaxed text-foreground/90">
          <section className="space-y-4">
            <p>
              &ldquo;Executor&rdquo; at{" "}
              <span className="font-mono text-base">
                executor.thesobercoder.in
              </span>{" "}
              is a personal, self-hosted tool run by Soham Dasgupta for my own
              use. It is not a public service, and it is not offered to anyone
              else.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-sans font-bold uppercase tracking-widest text-primary">
              What it accesses
            </h2>
            <p>
              When I connect a Google account, Executor can access the Google
              data I approve on the consent screen, such as Gmail, Google
              Calendar, Drive, Docs, Sheets, Contacts and Tasks.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-sans font-bold uppercase tracking-widest text-primary">
              How the data is used
            </h2>
            <p>
              Google data is used only to carry out actions I request through my
              own AI assistants, for example reading or sending email, or
              checking my calendar. It is not used for advertising, not sold,
              not shared with third parties, and not used to train AI models.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-sans font-bold uppercase tracking-widest text-primary">
              Storage and security
            </h2>
            <p>
              OAuth tokens are stored encrypted on my own server. Email, files
              and other content are fetched from Google when a request needs
              them and are not kept as a separate copy.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-sans font-bold uppercase tracking-widest text-primary">
              Google API Services User Data Policy
            </h2>
            <p>
              Executor&apos;s use and transfer of information received from
              Google APIs adheres to the{" "}
              <Link
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Google API Services User Data Policy
              </Link>
              , including the Limited Use requirements.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-sans font-bold uppercase tracking-widest text-primary">
              Removing access
            </h2>
            <p>
              Access can be revoked at any time from{" "}
              <Link
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                myaccount.google.com/permissions
              </Link>
              .
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-sans font-bold uppercase tracking-widest text-primary">
              Contact
            </h2>
            <p>
              <Link href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </Link>
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
