import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDownload,
  faArrowRight,
  faBolt,
  faShieldHalved,
  faFeather,
  faWindowMaximize,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faGithub,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import Reveal from "@/components/common/Reveal";
import Accordion from "@/components/ui/Accordion";
import Marquee from "@/components/ui/Marquee";
import JsonLd, {
  SITE_URL,
  browserApp,
  faqPage,
  founder,
  organization,
} from "@/components/common/metadata/JsonLd";
import extensions from "@/lib/extensions";

const products = [
  {
    name: "Webvium Browser",
    description:
      "A free Android browser of about 300 KB with a built-in adblocker, smart search, private tabs, and no account required.",
    link: { label: "Explore the browser", href: "/browser" },
  },
  {
    name: "Webvium VPN",
    description:
      "A lightweight VPN for Android, designed with the same focus on speed, simplicity, and privacy.",
    link: { label: "Learn about the VPN", href: "/vpn" },
  },
  {
    name: "Extensions",
    description:
      "Free, open-source extensions for Chrome, Edge, Brave, and other Chromium-based desktop browsers.",
    link: { label: "Browse extensions", href: "/#extensions" },
  },
  {
    name: "More to come",
    description:
      "Webvium is growing. New tools will join the family, built to stay small and focused.",
    link: { label: "Follow development", href: "#follow" },
  },
];

const principles = [
  {
    icon: faFeather,
    title: "Small by design",
    description:
      "Each product is built for a clear job and kept light, so it takes less space on your device.",
  },
  {
    icon: faShieldHalved,
    title: "Privacy first",
    description:
      "We build with privacy in mind from the start, not as a setting you have to go looking for.",
  },
  {
    icon: faBolt,
    title: "Simple and fast",
    description:
      "Calm interfaces that keep the tools you use close and everything else out of your way.",
  },
];

const faqs = [
  {
    question: "What is Webvium?",
    answer:
      "Webvium is a family of lightweight, privacy-focused software. It includes Webvium Browser for Android, Webvium VPN, Web App, an open-source template for turning websites into Android apps, and open-source browser extensions, with more to come.",
  },
  {
    question: "Is Webvium free?",
    answer:
      "Webvium Browser, Web App, and the browser extensions are free to download and use.",
  },
  {
    question: "Is Webvium open source?",
    answer:
      "Web App and the browser extensions are open source on GitHub. Webvium Browser has private source code and is distributed for free through Google Play and Uptodown.",
  },
  {
    question: "Where do I get support?",
    answer:
      "Open an issue on GitHub or reach us through the Webvium pages on Facebook and YouTube. Webvium Browser also has an in-app report screen.",
  },
  {
    question: "How do I install an extension from GitHub?",
    answer:
      'Open the extension\'s GitHub link and download the latest release (or the repository as a ZIP), then extract it. In Chrome, Brave or another Chromium-based browser, go to chrome://extensions, turn on Developer mode, click "Load unpacked" and select the extracted folder. In Firefox, open about:debugging#/runtime/this-firefox, click "Load Temporary Add-on" and select the manifest.json file. Firefox removes temporary add-ons when it restarts.',
  },
  {
    question: "How do I install an extension from the Chrome Web Store?",
    answer:
      'Open the extension\'s Chrome Web Store link and click "Add to Chrome", then confirm the permissions. The same link works in Brave, Edge and other Chromium-based browsers, which may label the button "Add to Brave" or similar. Firefox can\'t install from the Chrome Web Store, so use the GitHub method there instead.',
  },
];

const community = [
  {
    label: "GitHub",
    description:
      "Source code for Web App and the extensions, issue tracking, and releases.",
    href: "https://github.com/webvium",
    icon: faGithub,
  },
  {
    label: "YouTube",
    description: "Feature walkthroughs, release overviews, and demos.",
    href: "https://youtube.com/@webvium",
    icon: faYoutube,
  },
  {
    label: "Facebook",
    description: "Announcements, community discussion, and project updates.",
    href: "https://facebook.com/the.webvium.project",
    icon: faFacebook,
  },
];

const section = "flex min-h-screen flex-col justify-center px-5 py-24";
const sectionAlt = `${section} bg-surface`;
const innerClass = "mx-auto w-full max-w-5xl";

export default function Home() {
  return (
    <div>
      <JsonLd
        data={[
          organization,
          founder,
          browserApp,
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: "Webvium",
            url: SITE_URL,
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
          faqPage(faqs),
        ]}
      />

      <section className={`${section} relative overflow-hidden`}>
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" />

        <div className="relative mx-auto w-full max-w-3xl text-center">
          <Reveal
            as="h1"
            delay={80}
            className="text-4xl font-semibold leading-tight sm:text-6xl"
          >
            Lightweight software for a faster, more private web
          </Reveal>
          <Reveal
            as="p"
            delay={160}
            className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg"
          >
            Webvium is a growing family of tools: a browser, a VPN, extensions,
            and more to come.
          </Reveal>
          <Reveal
            delay={240}
            className="mt-10 flex flex-col justify-center gap-3 sm:flex-row"
          >
            <Link
              href="#products"
              className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-contrast transition-transform hover:scale-[1.03] active:scale-95"
            >
              Explore products
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
            <Link
              href="/downloads"
              className="flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 font-medium transition-colors hover:bg-surface-2"
            >
              <FontAwesomeIcon icon={faDownload} />
              Downloads
            </Link>
          </Reveal>
        </div>
      </section>

      <section id="products" className={sectionAlt}>
        <div className={innerClass}>
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            Webvium products
          </Reveal>
          <Reveal as="p" delay={80} className="mt-3 max-w-2xl text-muted">
            One approach across everything we make: light, private, and easy to
            use.
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, i) => (
              <Reveal key={product.name} delay={i * 80}>
                <Link
                  href={product.link.href}
                  className="card flex h-full flex-col p-6 transition-transform hover:-translate-y-1"
                >
                  <h3 className="mt-1 text-lg font-semibold">{product.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted">
                    {product.description}
                  </p>
                  <span className="mt-5 flex items-center gap-2 text-sm font-medium text-primary">
                    {product.link.label}
                    <FontAwesomeIcon icon={faArrowRight} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="extensions" className={sectionAlt}>
        <div className={innerClass}>
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            Open-source extensions for Chrome, Edge, and Brave
          </Reveal>
          <Reveal as="p" delay={80} className="mt-3 max-w-2xl text-muted">
            Small utilities for Chromium-based desktop browsers, covering ad
            blocking, in-page debugging, storage inspection, and a custom new
            tab page. The source for each one is on GitHub.
          </Reveal>
        </div>

        <Reveal delay={160} className="mt-12">
          <Marquee
            items={extensions.map((extension) => (
              <Link
                key={extension.name}
                href={`/extensions/${extension.name.toLocaleLowerCase().replaceAll(" ", "-")}`}
                className="card flex h-full w-72 flex-col p-6"
                style={{ boxShadow: "none" }}
              >
                <h3 className="text-lg font-semibold">{extension.name}</h3>
                <p className="mt-3 line-clamp-4 text-sm text-muted">
                  {extension.description}
                </p>
              </Link>
            ))}
          />
        </Reveal>
      </section>

      <section id="principles" className={section}>
        <div className={innerClass}>
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            What every Webvium product aims for
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {principles.map((principle, i) => (
              <Reveal key={principle.title} delay={i * 80} className="card p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <FontAwesomeIcon icon={principle.icon} />
                </span>
                <h3 className="mt-4 text-lg font-semibold">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {principle.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className={sectionAlt}>
        <div className="mx-auto w-full max-w-2xl">
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            Frequently asked questions about Webvium
          </Reveal>
          <Reveal delay={120} className="mt-12">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <section id="follow" className={section}>
        <div className={innerClass}>
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            Follow Webvium development
          </Reveal>
          <Reveal as="p" delay={80} className="mt-3 max-w-2xl text-muted">
            Webvium is built in public. Release notes, previews, and
            announcements are posted on these channels first.
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {community.map((item, i) => (
              <Reveal key={item.label} delay={i * 80}>
                <Link
                  href={item.href}
                  className="card flex h-full flex-col p-6 transition-transform hover:-translate-y-1"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <FontAwesomeIcon icon={item.icon} />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{item.label}</h3>
                  <p className="mt-2 text-sm text-muted">{item.description}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${section} relative overflow-hidden`}>
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto w-full max-w-2xl text-center">
          <Reveal as="h2" className="text-3xl font-semibold sm:text-5xl">
            Get started with Webvium
          </Reveal>
          <Reveal
            as="p"
            delay={80}
            className="mx-auto mt-5 max-w-md text-muted"
          >
            Download the browser and extensions today, and watch for what comes
            next.
          </Reveal>
          <Reveal delay={160} className="mt-10">
            <Link
              href="/downloads"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-medium text-primary-contrast transition-transform hover:scale-[1.03] active:scale-95"
            >
              <FontAwesomeIcon icon={faDownload} />
              View downloads
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
