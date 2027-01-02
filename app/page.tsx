import type { Metadata } from "next";
import Link from "next/link";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  siteUrl,
} from "./lib/site";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: siteUrl("/"),
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: siteUrl("/"),
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

const faqs = [
  {
    question: "Is Writepad a free online notepad?",
    answer:
      "Yes. Writepad is free to use and requires no sign-up, login, or subscription. Open the writing pad in your browser and start typing.",
  },
  {
    question: "Is Writepad a programming or code editor?",
    answer:
      "No. Writepad is built for everyday writing and document editing, not software development. It has a visual formatting toolbar instead of a terminal, syntax highlighting, or coding extensions, and it saves your documents as .html files that can be opened in any browser.",
  },
  {
    question: "Does Writepad work offline?",
    answer:
      "All editing and file handling happen locally in your browser once the page has loaded, and nothing is uploaded. However, this site does not include an offline page cache yet, so you need an internet connection to open or reload the page. Changes are written to your chosen folder only when you click Save, not automatically.",
  },
  {
    question: "Where are my documents saved?",
    answer:
      "Documents are saved as .html files directly in the local folder you choose using the browser's folder picker. The app remembers only the folder handle and the name of the last opened file in your browser's IndexedDB so you can return to your work.",
  },
  {
    question: "Are my notes uploaded or stored on a server?",
    answer:
      "No. Your text and files stay on your device, and there is no account or cloud storage. Folder access is controlled by browser permissions, and you can disconnect the folder from the sidebar at any time.",
  },
  {
    question: "Can I create, rename, and delete files?",
    answer:
      "Yes. The file sidebar lists .html files in the selected folder and lets you create new .html files, rename existing ones, delete files after confirmation, and switch between files. Switching files asks you to confirm before discarding unsaved changes.",
  },
  {
    question: "What formatting tools are included?",
    answer:
      "The visual toolbar includes headings, font family and size, bold, italic, underline, strikethrough, subscript, superscript, text color and highlight, text alignment, bullet and numbered lists, task lists, blockquotes, code blocks, horizontal rules, links, images by URL, and tables.",
  },
  {
    question: "Which browsers and devices are supported?",
    answer:
      "Local folder support requires a Chromium-based browser with the File System Access API: Chrome or Edge 86+ on desktop, Chrome for Android 132+, and Samsung Internet 29+, served over HTTPS or localhost. Firefox and Safari do not offer the required directory picker. The interface is responsive on phones and tablets, and folder permissions may need to be granted again after a refresh on Android.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": siteUrl("/#organization"),
      name: SITE_NAME,
      url: siteUrl("/"),
    },
    {
      "@type": "WebSite",
      "@id": siteUrl("/#website"),
      name: `${SITE_NAME} — ${SITE_TAGLINE}`,
      alternateName: "Free Online Notepad",
      url: siteUrl("/"),
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": siteUrl("/#organization") },
    },
    {
      "@type": "WebApplication",
      "@id": siteUrl("/#app"),
      name: SITE_NAME,
      url: siteUrl("/editor"),
      description: SITE_DESCRIPTION,
      applicationCategory: "UtilitiesApplication",
      operatingSystem:
        "Windows, macOS, Linux, ChromeOS, and Android with a Chromium-based browser",
      browserRequirements:
        "Requires a browser with the File System Access API (Chrome/Edge 86+, Chrome for Android 132+, Samsung Internet 29+) over HTTPS or localhost",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "Write and format everyday text in your browser",
        "Create, open, rename, and delete .html documents in a local folder",
        "Visual formatting with headings, lists, tables, links, and images",
        "Saved and unsaved change indicator",
        "No uploads, no accounts, no server storage",
        "Mobile responsive interface",
      ],
      publisher: { "@id": siteUrl("/#organization") },
      isPartOf: { "@id": siteUrl("/#website") },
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
    title: "Write directly in your browser",
    description:
      "Open the notepad and start typing notes, drafts, letters, or checklists. There is nothing to install and no account to set up.",
  },
  {
    title: "Format text visually",
    description:
      "Use headings, font choices, bold, italic, underline, colors, highlighting, alignment, lists, task lists, tables, links, and images by URL.",
  },
  {
    title: "Work with local files and folders",
    description:
      "Connect a folder on your computer or Android device. Browse .html files in the sidebar, create new ones, rename or delete them, and switch between documents.",
  },
  {
    title: "Your documents stay on your device",
    description:
      "Clicking Save writes your document straight back to the local folder you selected. Nothing is uploaded or synced to a server.",
  },
  {
    title: "Know when you are saved",
    description:
      "A Saved / Unsaved badge shows whether your latest edits have been written to disk, and the app asks before discarding unsaved changes.",
  },
  {
    title: "Made for writing, not coding",
    description:
      "No terminal, build tools, or code syntax highlighting. Documents are saved as .html files you can open in any browser.",
  },
];

const steps = [
  {
    title: "1. Open the writing pad and choose a folder",
    text: "Open the editor and select the local folder where you keep your documents. Grant read/write permission when your browser asks.",
  },
  {
    title: "2. Open or create a document",
    text: "Pick an existing .html file from the sidebar, or click + New File and enter a name. The .html extension is added automatically.",
  },
  {
    title: "3. Write, format, and save",
    text: "Draft your text with the visual toolbar, then click Save (or press Ctrl+S). The Saved badge confirms when your changes are on disk.",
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
            <span className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center text-sm font-bold">
              W
            </span>
            <span className="text-sm sm:text-base">{SITE_NAME}</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 text-sm text-muted">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#writing-not-coding" className="hover:text-foreground transition-colors">Why Writepad</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How it works</a>
            <a href="#privacy" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
          </nav>
          <Link
            href="/editor"
            className="px-4 py-2 text-sm font-medium bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors"
          >
            Open Notepad
          </Link>
        </div>
      </header>

      <main>
        <section aria-labelledby="hero-heading" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-24">
          <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
            <div>
              <p className="inline-block text-xs font-semibold uppercase tracking-wider text-accent bg-active-bg border border-border rounded-full px-3 py-1 mb-5">
                Free &middot; Private &middot; No login
              </p>
              <h1 id="hero-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-foreground">
                A Simple Online Writing Pad for Everyday Text
              </h1>
              <p className="mt-5 text-base sm:text-lg text-muted leading-relaxed">
                Writepad is a free online notepad for notes, drafts, letters, and everyday documents. Write and format text directly in your browser, then save it as a local .html file in a folder you choose. No account, no uploads, and no programming tools in the way.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/editor"
                  className="px-6 py-3 text-sm font-medium bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors"
                >
                  Open the Free Notepad
                </Link>
                <a
                  href="#how-it-works"
                  className="px-6 py-3 text-sm font-medium text-foreground border border-border rounded-lg hover:bg-hover-bg transition-colors"
                >
                  See how it works
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <li>No sign-up</li>
                <li>No uploads</li>
                <li>Saves to your own folder</li>
              </ul>
            </div>

            <div aria-hidden="true" className="rounded-xl border border-border bg-white shadow-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-toolbar-bg">
                <span className="w-2.5 h-2.5 rounded-full bg-border" />
                <span className="w-2.5 h-2.5 rounded-full bg-border" />
                <span className="w-2.5 h-2.5 rounded-full bg-border" />
                <span className="ml-2 text-xs font-mono text-muted">notes.html</span>
                <span className="ml-auto text-[11px] px-2 py-0.5 rounded-full border text-green-700 bg-green-50 border-green-200">
                  Saved
                </span>
              </div>
              <div className="flex min-h-[260px]">
                <div className="w-36 sm:w-44 border-r border-border bg-sidebar-bg p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted mb-2">Files</p>
                  <div className="text-xs px-2 py-1.5 rounded bg-active-bg text-accent font-medium">notes.html</div>
                  <div className="text-xs px-2 py-1.5 rounded text-foreground">draft.html</div>
                  <div className="text-xs px-2 py-1.5 rounded text-foreground">checklist.html</div>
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
              An online notepad built for everyday writing
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              Draft, format, and organize documents on your own device with a simple visual editing interface.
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

        <section id="writing-not-coding" aria-labelledby="writing-heading" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="max-w-3xl">
            <h2 id="writing-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
              A writing pad, not a programming editor
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
              Searches for &ldquo;text editor&rdquo; often point to developer tools built for source code. Writepad is different: it is a simple writing and document tool for ordinary users who want to jot down notes, draft documents, and format everyday text.
            </p>
            <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
              You will not find a code terminal, syntax highlighting, extensions, or project build tools here. Instead, you get a clean page, a visual formatting toolbar, and local .html files that open in any browser.
            </p>
          </div>
        </section>

        <section id="how-it-works" aria-labelledby="how-heading" className="border-t border-border bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
            <h2 id="how-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
              How to write and save a document
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              Three steps from a blank page to a document saved on your own device.
            </p>
            <ol className="mt-10 grid md:grid-cols-3 gap-5">
              {steps.map((step) => (
                <li key={step.title} className="p-6 rounded-xl border border-border bg-background">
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
                Start writing now
              </Link>
            </div>
          </div>
        </section>

        <section id="privacy" aria-labelledby="privacy-heading" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h2 id="privacy-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
                Private, local document handling
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                Writepad uses the browser&apos;s File System Access API to read and write files in a folder you select. Your text is never uploaded to a server, and there is no cloud account or sync. The only data kept in IndexedDB is the handle to your chosen folder and the name of the last opened file.
              </p>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                All editing and saving happen locally once the page has loaded. This site does not include an offline page cache yet, so you need an internet connection to open or reload it, and files are written to your folder only when you click Save.
              </p>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                Folder access is controlled by browser permissions, and you can disconnect the folder at any time from the sidebar.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-border bg-white">
              <h3 className="text-base font-semibold">Browser requirements</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Local folder editing needs a Chromium-based browser over HTTPS or localhost:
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

        <section id="faq" aria-labelledby="faq-heading" className="border-t border-border bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-20">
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
          </div>
        </section>

        <section className="border-t border-border bg-active-bg">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to open your free online notepad?
            </h2>
            <p className="mt-3 text-muted">
              Pick a local folder, write your text, and save a document straight to your device.
            </p>
            <Link
              href="/editor"
              className="inline-block mt-7 px-6 py-3 text-sm font-medium bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors"
            >
              Open Writepad
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-accent text-white flex items-center justify-center text-[11px] font-bold">
              W
            </span>
            <span>{SITE_NAME} &middot; {SITE_TAGLINE} &middot; Files stay on your device</span>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            <Link href="/editor" className="hover:text-foreground">Open Notepad</Link>
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#privacy" className="hover:text-foreground">Privacy</a>
            <a href="#faq" className="hover:text-foreground">FAQ</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
