import type { Metadata } from "next";
import Link from "next/link";
import { SITE_DESCRIPTION, SITE_NAME, siteUrl } from "./lib/site";

const HOME_TITLE = "Free Offline HTML Editor — Edit Local Files Privately in Your Browser";
const HOME_DESCRIPTION =
  "Edit HTML files directly from a folder on your computer or Android device with no uploads, no accounts, and no cloud storage. Open the free offline HTML editor in your browser.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: siteUrl("/"),
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: siteUrl("/"),
  },
  twitter: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

const faqs = [
  {
    question: "Is this HTML editor really offline?",
    answer:
      "Yes. The editor runs entirely in your browser and uses the File System Access API to read and write files in a folder you choose. Your documents are never uploaded to a server, and no account or internet connection is required once the page is loaded.",
  },
  {
    question: "Where are my files saved?",
    answer:
      "Files are saved directly back to the local folder you selected with the folder picker. Only the folder handle and the name of the last opened file are stored in your browser's IndexedDB so the app can reopen them on your next visit.",
  },
  {
    question: "Which browsers support the offline editor?",
    answer:
      "Folder access requires a Chromium browser: Chrome or Edge 86+ on desktop, Chrome for Android 132+, and Samsung Internet 29+. The site must be opened over HTTPS or localhost. Firefox and Safari do not provide the directory picker this editor needs.",
  },
  {
    question: "Can I create, rename, and delete HTML files?",
    answer:
      "Yes. The file sidebar lets you create new .html files, rename existing files, delete files with confirmation, and switch between files. You are asked to confirm before discarding unsaved changes when opening another file.",
  },
  {
    question: "What formatting tools are included?",
    answer:
      "The rich text toolbar includes headings, font family and size, bold, italic, underline, strikethrough, subscript, superscript, text color and highlight, alignment, bullet and numbered lists, task lists, blockquotes, code blocks, links, images, horizontal rules, and tables.",
  },
  {
    question: "Does the editor work on mobile?",
    answer:
      "The interface is responsive on phones and tablets, with a slide-out file sidebar and a compact toolbar. On Android, Chrome 132+ and Samsung Internet 29+ support local folder editing; folder permissions must be granted again after a refresh on Android.",
  },
  {
    question: "Can I use the editor on a Chromebook or Linux machine?",
    answer:
      "Yes. Any device with a modern Chromium‑based browser (Chrome, Edge, Brave, Opera) and HTTPS or localhost access can run the editor. The File System Access API is supported on desktop Linux distributions that allow folder picker permissions.",
  },
  {
    question: "Will the editor slow down my computer?",
    answer:
      "No. The editor is a static web page that runs entirely in your browser; it does not consume CPU or memory outside the tab, and it does not send any data to a remote server.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: SITE_NAME,
      url: siteUrl("/"),
      description: SITE_DESCRIPTION,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any modern browser",
      browserRequirements:
        "Requires a browser with the File System Access API (Chrome/Edge 86+, Chrome for Android 132+, Samsung Internet 29+)",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "Edit local HTML files offline",
        "Create, rename, and delete HTML files in a local folder",
        "Rich text formatting with tables, images, links, and task lists",
        "Saved and unsaved change indicator",
        "No uploads, no accounts, no server storage",
        "Mobile responsive interface",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

const features = [
  {
    title: "Files stay on your device",
    description:
      "Connect a local folder through the browser's File System Access API. Every edit is written straight to your disk, never to a remote server.",
  },
  {
    title: "True offline-first workflow",
    description:
      "Once loaded, the editor works without an internet connection. Write, format, and save HTML files whenever and wherever you are.",
  },
  {
    title: "Rich formatting tools",
    description:
      "Format with headings, colors, fonts, alignment, lists, task lists, links, images, code blocks, and tables in a familiar WYSIWYG editor.",
  },
  {
    title: "Manage your HTML folder",
    description:
      "Create new .html files, rename or delete existing ones, and jump between files from the sidebar without leaving the browser.",
  },
  {
    title: "Clear saved status",
    description:
      "A live Saved / Unsaved badge shows whether your current content has been written to disk, and switching files warns you before discarding edits.",
  },
  {
    title: "No account, no tracking",
    description:
      "There is nothing to sign up for and no cloud account to configure. Only your folder handle and last opened file are remembered locally.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-full bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 font-semibold text-foreground">
            <span className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center font-mono text-sm">
              {"</>"}
            </span>
            <span className="text-sm sm:text-base">{SITE_NAME}</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 text-sm text-muted">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How it works</a>
            <a href="#privacy" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
          </nav>
          <Link
            href="/editor"
            className="px-4 py-2 text-sm font-medium bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors"
          >
            Open Editor
          </Link>
        </div>
      </header>

      <main>
        <section aria-labelledby="hero-heading" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-24">
          <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
            <div>
              <p className="inline-block text-xs font-semibold uppercase tracking-wider text-accent bg-active-bg border border-border rounded-full px-3 py-1 mb-5">
                Private &middot; Offline-first &middot; Free
              </p>
              <h1 id="hero-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-foreground">
                Edit local HTML files privately in your browser
              </h1>
<p className="mt-5 text-base sm:text-lg text-muted leading-relaxed">
              Edit HTML files locally with this free offline HTML editor — no uploads, no cloud, just your browser. Open a folder, create, format, and save .html files directly on your computer or Android device. A private, fast, and lightweight editor for developers, students, and anyone who wants to code without a server. Try the offline HTML editor today and keep your files to yourself.
            </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/editor"
                  className="px-6 py-3 text-sm font-medium bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors"
                >
                  Launch the Editor
                </Link>
                <a
                  href="#how-it-works"
                  className="px-6 py-3 text-sm font-medium text-foreground border border-border rounded-lg hover:bg-hover-bg transition-colors"
                >
                  See how it works
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <li>No uploads</li>
                <li>No sign-up</li>
                <li>Saves to your folder</li>
              </ul>
            </div>

            <div aria-hidden="true" className="rounded-xl border border-border bg-white shadow-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-toolbar-bg">
                <span className="w-2.5 h-2.5 rounded-full bg-border" />
                <span className="w-2.5 h-2.5 rounded-full bg-border" />
                <span className="w-2.5 h-2.5 rounded-full bg-border" />
                <span className="ml-2 text-xs font-mono text-muted">index.html</span>
                <span className="ml-auto text-[11px] px-2 py-0.5 rounded-full border text-green-700 bg-green-50 border-green-200">
                  Saved
                </span>
              </div>
              <div className="flex min-h-[260px]">
                <div className="w-36 sm:w-44 border-r border-border bg-sidebar-bg p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted mb-2">Files</p>
                  <div className="text-xs px-2 py-1.5 rounded bg-active-bg text-accent font-medium">index.html</div>
                  <div className="text-xs px-2 py-1.5 rounded text-foreground">about.html</div>
                  <div className="text-xs px-2 py-1.5 rounded text-foreground">notes.html</div>
                </div>
                <div className="flex-1 p-5 space-y-3">
                  <div className="h-5 w-2/3 rounded bg-active-bg" />
                  <div className="h-3 w-full rounded bg-hover-bg" />
                  <div className="h-3 w-11/12 rounded bg-hover-bg" />
                  <div className="h-3 w-4/5 rounded bg-hover-bg" />
                  <div className="h-8 w-full rounded border border-border bg-background" />
                  <div className="h-3 w-3/4 rounded bg-hover-bg" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" aria-labelledby="features-heading" className="border-t border-border bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
            <h2 id="features-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
              A focused editor for local HTML files
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              Everything you need to draft, format, and organize HTML documents on your own machine without a cloud backend.
            </p>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map((feature) => (
                <article key={feature.title} className="p-6 rounded-xl border border-border bg-background">
                  <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" aria-labelledby="how-heading" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <h2 id="how-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
            How to edit HTML files offline
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Get started in three steps. No installation, no configuration, and no file conversion.
          </p>
          <ol className="mt-10 grid md:grid-cols-3 gap-5">
            {[
              {
                title: "1. Select a folder",
                text: "Open the editor and choose the local folder that contains your HTML files. Grant read/write permission when your browser asks.",
              },
              {
                title: "2. Open or create a file",
                text: "Pick an existing .html file from the sidebar or create a new one. The file's current content loads into the editor immediately.",
              },
              {
                title: "3. Edit and save",
                text: "Use the formatting toolbar to write your content and click Save. The Saved / Unsaved badge confirms when changes are on disk.",
              },
            ].map((step) => (
              <li key={step.title} className="p-6 rounded-xl border border-border bg-white">
                <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <Link
              href="/editor"
              className="inline-flex px-5 py-2.5 text-sm font-medium bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors"
            >
              Start editing now
            </Link>
          </div>
        </section>

        <section id="privacy" aria-labelledby="privacy-heading" className="border-t border-border bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20 grid md:grid-cols-2 gap-10">
            <div>
              <h2 id="privacy-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
                Your documents never leave your device
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                This is a browser-based offline HTML editor built on the File System Access API. It does not upload, copy, or sync your files to any server. The only data kept in IndexedDB is the handle to the folder you selected and the name of the last opened file, so you can return to your work after a refresh.
              </p>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                Folder access is controlled by browser permissions, and you can revoke or disconnect it at any time from the sidebar.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-border bg-background">
              <h3 className="text-base font-semibold">Browser requirements</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Local folder editing needs a Chromium browser over HTTPS or localhost:
              </p>
              <ul className="mt-4 space-y-2 text-sm text-foreground">
                <li>Chrome and Edge 86+ on Windows, macOS, Linux, and ChromeOS</li>
                <li>Chrome for Android 132+ and Samsung Internet 29+</li>
                <li>Firefox and Safari do not support the required directory picker</li>
                <li>Always select an empty folder or create a new empty folder before opening files to avoid overwriting existing content.</li>
                <li>Never create folders in system locations such as C:\Windows or Program Files.</li>
                <li>Do not make changes in generated files; use the editor UI for all modifications.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="faq" aria-labelledby="faq-heading" className="max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <h2 id="faq-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
            Frequently asked questions
          </h2>
          <div className="mt-8 divide-y divide-border border-t border-border">
            {faqs.map((faq) => (
              <div key={faq.question} className="py-5">
                <h3 className="text-base font-semibold text-foreground">{faq.question}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-border bg-active-bg">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to write HTML without uploading a thing?
            </h2>
            <p className="mt-3 text-muted">
              Open the editor, pick a folder, and start saving files locally right away.
            </p>
            <Link
              href="/editor"
              className="inline-block mt-7 px-6 py-3 text-sm font-medium bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors"
            >
              Open Offline Editor
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-accent text-white flex items-center justify-center font-mono text-[11px]">
              {"</>"}
            </span>
            <span>{SITE_NAME} &middot; Files stay on your device</span>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            <Link href="/editor" className="hover:text-foreground">Editor</Link>
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#privacy" className="hover:text-foreground">Privacy</a>
            <a href="#faq" className="hover:text-foreground">FAQ</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
