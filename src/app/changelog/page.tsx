import extensions, { Extension } from "@/lib/extensions";
import { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faChrome,
  faGithub,
  faGooglePlay,
} from "@fortawesome/free-brands-svg-icons";
import {
  faArrowRight,
  faClockRotateLeft,
  faDownload,
  faGlobe,
  faHouse,
  faMagnifyingGlass,
  faMobileScreen,
  faPuzzlePiece,
  faShieldHalved,
  faWindowMaximize,
} from "@fortawesome/free-solid-svg-icons";
import Reveal from "@/components/common/Reveal";
import HeroMedia from "@/components/common/HeroMedia";
import Accordion from "@/components/ui/Accordion";
import JsonLd, {
  faqPage,
  founder,
  organization,
} from "@/components/common/metadata/JsonLd";

const pageTitle = "Downloads - Webvium Browser and VPN";
const pageDescription =
  "Get Webvium Browser 4 on Google Play or Uptodown, and the earlier Webvium VPN 1.1 release on Uptodown.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "https://www.webvium.com/downloads",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "https://www.webvium.com/downloads",
    siteName: "Webvium",
    images: [
      {
        url: "https://www.webvium.com/images/webvium-banner.png",
        width: 1200,
        height: 630,
        alt: "Webvium Software Ecosystem",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["https://www.webvium.com/images/webvium-banner.png"],
    creator: "@mrepol742",
  },
};

interface Download {
  name: string;
  icon: IconDefinition;
  status: "Active" | "Coming soon" | "Under rework" | "Deprecated";
  description: string;
  details: { label: string; value: string }[];
  actions: {
    label: string;
    href: string;
    icon: IconDefinition;
    primary?: boolean;
  }[];
}

const downloads: Download[] = [
  {
    name: "Webvium Browser",
    icon: faGlobe,
    status: "Active",
    description:
      "A free, lightweight Android web browser with a calm new interface, a built-in adblocker with over 100,000 filter rules, smart search, and experimental extensions. Available on Google Play and Uptodown. The two builds are signed differently, so pick one store and keep updating from it.",
    details: [
      { label: "Platform", value: "Android 5.0+" },
      { label: "Version", value: "4.0.1" },
      { label: "Size", value: "About 300 KB" },
      { label: "Price", value: "Free" },
    ],
    actions: [
      {
        label: "Get it on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.webvium.browser",
        icon: faGooglePlay,
        primary: true,
      },
      {
        label: "Get it on Uptodown",
        href: "https://webvium.en.uptodown.com/android",
        icon: faDownload,
      },
      { label: "Learn more", href: "/browser", icon: faArrowRight },
    ],
  },
  {
    name: "Webvium VPN",
    icon: faShieldHalved,
    status: "Under rework",
    description:
      "First launched as an experiment and later discontinued. A new, lighter version is being built. The earlier 1.1 release from 2022 is still listed on Uptodown and is not the reworked app.",
    details: [
      { label: "Platform", value: "Android 5.0+" },
      { label: "Version", value: "1.1 (2022)" },
      { label: "Size", value: "7 MB" },
      { label: "Price", value: "Free" },
    ],
    actions: [
      {
        label: "Get it on Uptodown",
        href: "https://webvium-vpn.en.uptodown.com/android",
        icon: faDownload,
      },
      { label: "Learn more", href: "/vpn", icon: faArrowRight },
    ],
  },
  {
    name: "Web App",
    icon: faWindowMaximize,
    status: "Active",
    description:
      "An open-source Android project template that turns any website into an installable app. It includes fullscreen video, file downloads, deep links, custom error pages, and Chrome Custom Tabs for external links. Clone it, set your URL, and build the APK in Android Studio.",
    details: [
      { label: "Platform", value: "Android" },
      { label: "Built with", value: "Kotlin, Jetpack Compose" },
      { label: "License", value: "MIT" },
    ],
    actions: [
      {
        label: "Fork on GitHub",
        href: "https://github.com/webvium/web-appp",
        icon: faGithub,
        primary: true,
      },
    ],
  },
  {
    name: "Webvium Launcher",
    icon: faHouse,
    status: "Coming soon",
    description:
      "A minimal Android home screen launcher built with the same focus on speed and small size as the browser. It is under active development, and you can follow progress on GitHub.",
    details: [
      { label: "Platform", value: "Android" },
      { label: "Status", value: "In development" },
    ],
    actions: [
      {
        label: "View on GitHub",
        href: "https://github.com/webvium/webvium-launcher",
        icon: faGithub,
        primary: true,
      },
    ],
  },
  {
    name: "Webvium Search",
    icon: faMagnifyingGlass,
    status: "Deprecated",
    description:
      "The search homepage that served as Webvium Browser's default start page from 2024. It was replaced by a native homepage inside the browser in 2026. The source code remains available.",
    details: [{ label: "Active", value: "2024 to 2026" }],
    actions: [
      {
        label: "View on GitHub",
        href: "https://github.com/mrepol742/mrepol742.github.io/tree/master/search",
        icon: faGithub,
      },
    ],
  },
];

// Chrome Web Store listings, keyed by GitHub repository name
const chromeStoreUrls: Record<string, string> = {
  "awesome-new-tab-extension":
    "https://chromewebstore.google.com/detail/awesome-new-tab/kfoebhjfkkmenooogbaaamhnknaknbmk",
};

const getChromeStoreUrl = (githubUrl = "") =>
  chromeStoreUrls[githubUrl.replace(/\/$/, "").split("/").pop() ?? ""];

const extensionSteps = [
  "Open the extension's GitHub page and download the repository as a ZIP file, then extract it.",
  "In Chrome, Edge, or Brave, open the extensions page (chrome://extensions, edge://extensions, or brave://extensions).",
  "Turn on Developer mode, choose Load unpacked, and select the extracted folder.",
  "Check the repository README for any extra build or setup steps for that extension.",
];

const faqs = [
  {
    question: "Which store should I use to download Webvium Browser?",
    answer:
      "Google Play is the primary release channel and receives updates first. Uptodown is a supported third-party store that follows Google Play releases, which is useful on devices without Google Play.",
  },
  {
    question: "Where can I download Webvium VPN?",
    answer:
      "The earlier Webvium VPN 1.1 release is listed on Uptodown only. It dates from 2022 and is not the reworked version, which is still in development.",
  },
  {
    question:
      "Is Webvium available on the Samsung Galaxy Store or Amazon Appstore?",
    answer:
      "Webvium was listed on the Samsung Galaxy Store and Amazon Appstore in the past, but those listings are no longer maintained. Use Google Play or Uptodown to get the current compatible version.",
  },
  {
    question:
      "Can the Uptodown version update the Google Play version, or the other way around?",
    answer:
      "No. The Google Play and Uptodown builds are signed with different keys, so they are not interchangeable. Installing the Uptodown APK over a Google Play install will fail, and Google Play will not update a copy installed from Uptodown. To switch stores, uninstall Webvium first, which removes its data, then install it from the store you want to keep using.",
  },
  {
    question: "Can I update an older Webvium install?",
    answer:
      "Older Webvium releases are not compatible with the 4.x releases because version 4 uses a new package name. Install the current version from Google Play or Uptodown instead of updating an old APK.",
  },
  {
    question: "Are the downloads free?",
    answer:
      "Yes. Every Webvium app and extension is free to download and use, with no paid version and no in-app purchases.",
  },
  {
    question: "Are the browser extensions on the Chrome Web Store?",
    answer:
      "Some are. Every extension is published as an open-source project on GitHub, and extensions that are also listed on the Chrome Web Store link to it from their own page. Anything not on the store can be installed in any Chromium-based browser by loading the unpacked extension folder in developer mode.",
  },
];

const section = "flex min-h-screen flex-col justify-center px-5 py-24";
const sectionAlt = `${section} bg-surface`;
const innerClass = "mx-auto w-full max-w-5xl";

const button =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium";
const buttonPrimary = `${button} bg-primary text-primary-contrast transition-transform hover:scale-[1.03] active:scale-95`;
const buttonOutline = `${button} border border-border transition-colors hover:bg-surface-2`;

export default function Downloads() {
  return (
    <div>
      <JsonLd
        data={[
          organization,
          founder,
          {
            "@type": "ItemList",
            name: "Webvium downloads",
            itemListElement: downloads
              .filter((item) => item.actions.length > 0)
              .map((item, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: item.name,
                url: item.actions[0].href,
              })),
          },
          faqPage(faqs),
        ]}
      />

      <section className={`${section} relative overflow-hidden`}>
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" />

        <div
          className={`relative ${innerClass} grid items-center gap-14 lg:grid-cols-2`}
        >
          <div>
            <Reveal
              as="h1"
              delay={80}
              className="text-4xl font-semibold leading-tight sm:text-6xl lg:text-5xl"
            >
              Download Webvium apps for Android
            </Reveal>
            <Reveal
              as="p"
              delay={160}
              className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg"
            >
              Get Webvium Browser 4 on Google Play or Uptodown, and the earlier
              Webvium VPN release on Uptodown. You can also find our open-source
              projects and extensions here.
            </Reveal>

            <Reveal
              delay={240}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <Link href="#apps" className={`${buttonPrimary} px-6 py-3`}>
                <FontAwesomeIcon icon={faMobileScreen} className="h-4 w-4" />
                Android apps
              </Link>
              <Link href="#extensions" className={`${buttonOutline} px-6 py-3`}>
                <FontAwesomeIcon icon={faPuzzlePiece} className="h-4 w-4" />
                Browser extensions
              </Link>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <HeroMedia
              type="wide"
              shot={{
                src: "/images/00-feature-graphic-1024x500.png",
                alt: "Webvium, a 300 KB web browser for Android with an adblocker, extensions, and fast search",
              }}
              width={1024}
              height={500}
            />
          </Reveal>
        </div>
      </section>

      <section id="apps" className={sectionAlt}>
        <div className={innerClass}>
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            Webvium apps and projects
          </Reveal>
          <Reveal as="p" delay={80} className="mt-3 max-w-2xl text-muted">
            Current apps, projects in development, and retired projects, with
            where to get each one.
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {downloads.map((item, i) => (
              <Reveal
                key={item.name}
                delay={(i % 2) * 80}
                className="card flex flex-col p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="flex items-center gap-3 text-lg font-semibold">
                    <FontAwesomeIcon
                      icon={item.icon}
                      className="h-5 w-5 text-muted"
                    />
                    {item.name}
                  </h3>
                  <span className="shrink-0 text-sm text-muted">
                    {item.status}
                  </span>
                </div>
                <p className="mt-3 flex-1 text-sm text-muted">
                  {item.description}
                </p>
                <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {item.details.map((detail) => (
                    <div key={detail.label}>
                      <dt className="text-xs text-muted">{detail.label}</dt>
                      <dd className="font-medium">{detail.value}</dd>
                    </div>
                  ))}
                </dl>
                {item.actions.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {item.actions.map((action) => (
                      <Link
                        key={action.label}
                        href={action.href}
                        className={`${action.primary ? buttonPrimary : buttonOutline} px-4 py-2 text-sm`}
                      >
                        <FontAwesomeIcon
                          icon={action.icon}
                          className="h-3.5 w-3.5"
                        />
                        {action.label}
                      </Link>
                    ))}
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="extensions" className={section}>
        <div className={innerClass}>
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            Browser extensions for Chrome, Edge, and Brave
          </Reveal>
          <Reveal as="p" delay={80} className="mt-3 max-w-2xl text-muted">
            Free, open-source extensions for Chromium-based desktop browsers.
            Each one does a single job, from blocking ads to inspecting cookies
            and local storage without opening DevTools.
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {extensions.map((extension: Extension, i: number) => (
              <Reveal
                key={extension.name}
                delay={i * 70}
                className="card flex flex-col p-6"
              >
                <h3 className="text-lg font-semibold">{extension.name}</h3>
                <p className="mt-3 flex-1 text-sm text-muted">
                  {extension.description}
                </p>
                {getChromeStoreUrl(extension.github_url) && (
                  <Link
                    href={getChromeStoreUrl(extension.github_url)}
                    className={`${buttonOutline} mt-4 self-start px-4 py-2 text-sm`}
                  >
                    <FontAwesomeIcon icon={faChrome} className="h-3.5 w-3.5" />
                    Add to Chrome
                  </Link>
                )}
                {extension.github_url && (
                  <Link
                    href={extension.github_url}
                    className="mt-4 inline-flex items-center gap-2 text-sm text-primary transition-opacity hover:opacity-80"
                  >
                    <FontAwesomeIcon icon={faGithub} className="h-4 w-4" />
                    View {extension.name} on GitHub
                  </Link>
                )}
              </Reveal>
            ))}
          </div>

          <Reveal className="card mt-12 p-6 sm:p-8">
            <h3 className="text-xl font-semibold">
              How to install a Webvium extension from GitHub
            </h3>
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm text-muted">
              {extensionSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className={sectionAlt}>
        <div className="mx-auto w-full max-w-2xl">
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            Download questions
          </Reveal>
          <Reveal delay={120} className="mt-12">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <section className={`${section} relative overflow-hidden`}>
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto w-full max-w-2xl text-center">
          <Reveal as="h2" className="text-3xl font-semibold sm:text-5xl">
            Small apps that respect your device
          </Reveal>
          <Reveal
            as="p"
            delay={80}
            className="mx-auto mt-5 max-w-md text-muted"
          >
            Every Webvium project shares the same focus on performance,
            simplicity, and user control. See what is new in each release.
          </Reveal>
          <Reveal delay={160} className="mt-10">
            <Link href="/changelog" className={`${buttonOutline} px-6 py-3`}>
              <FontAwesomeIcon icon={faClockRotateLeft} className="h-4 w-4" />
              Read the changelog
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
