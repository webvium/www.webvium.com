import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDownload,
  faSliders,
  faGaugeHigh,
  faShieldHalved,
  faHardDrive,
  faArrowUpRightFromSquare,
  faUserShield,
  faMobileScreen,
  faBolt,
  faGlobe,
} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/common/Reveal";
import HeroMedia from "@/components/common/HeroMedia";
import Accordion from "@/components/ui/Accordion";
import JsonLd, {
  browserApp,
  faqPage,
  founder,
  organization,
} from "@/components/common/metadata/JsonLd";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "VPN - Webvium",
  description:
    "Webvium VPN is a free, lightweight Android VPN app designed for simple, private, and secure browsing. Browse a catalog of public VPN servers, connect with ease, and enjoy a clean, straightforward experience with no account required. Built with privacy in mind, with no browsing history collection, tracking, or analytics. Runs on Android 5.0 and later.",
  alternates: {
    canonical: "https://www.webvium.com/vpn",
  },
  openGraph: {
    title: "VPN - Webvium",
    description:
      "Webvium VPN is a free, lightweight Android VPN app designed for simple, private, and secure browsing. Browse a catalog of public VPN servers, connect with ease, and enjoy a clean, straightforward experience with no account required. Built with privacy in mind, with no browsing history collection, tracking, or analytics. Runs on Android 5.0 and later.",
    url: "https://www.webvium.com/vpn",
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
    title: "VPN - Webvium",
    description:
      "Webvium VPN is a free, lightweight Android VPN app designed for simple, private, and secure browsing. Browse a catalog of public VPN servers, connect with ease, and enjoy a clean, straightforward experience with no account required. Built with privacy in mind, with no browsing history collection, tracking, or analytics. Runs on Android 5.0 and later.",
    images: ["https://www.webvium.com/images/webvium-banner.png"],
    creator: "@mrepol742",
  },
};

const features = [
  {
    icon: faGaugeHigh,
    title: "Lightweight and Simple",
    description:
      "A compact Android VPN app built for speed and simplicity. No unnecessary clutter, complicated setup, or account registration. Just open the app, browse available servers, and connect.",
  },
  {
    icon: faShieldHalved,
    title: "Privacy by Design",
    description:
      "Built with privacy in mind. Webvium VPN does not collect browsing history, personal information, analytics, or tracking data. Your privacy stays a priority throughout the experience.",
  },
  {
    icon: faGlobe,
    title: "Public VPN Servers",
    description:
      "Explore a catalog of publicly available VPN servers and choose one that suits your connection needs. Browse available locations and connect without complicated configuration.",
  },
  {
    icon: faBolt,
    title: "Quick Connections",
    description:
      "Connect to your selected VPN server with a straightforward experience. No lengthy setup process or unnecessary steps between opening the app and establishing a connection.",
  },
  {
    icon: faSliders,
    title: "Simple Server Management",
    description:
      "Browse available servers, review their connection details, and switch between configurations whenever you need. Keep your VPN connections organized in one place.",
  },
  {
    icon: faUserShield,
    title: "No Account Required",
    description:
      "Start using Webvium VPN without creating an account, providing an email address, or going through a registration process. Open the app and get started.",
  },
  {
    icon: faMobileScreen,
    title: "Made for Android",
    description:
      "Designed specifically for Android devices with a clean interface and native VPN integration. Runs on Android 5.0 and later.",
  },
  {
    icon: faHardDrive,
    title: "Your Data, Your Control",
    description:
      "Keep your preferences and app data under your control. Webvium VPN is designed to avoid unnecessary data collection and keep the experience straightforward.",
  },
];

const steps = [
  {
    title: "Download Webvium VPN",
    description:
      "Go to the Downloads page and choose your preferred download source.",
  },
  {
    title: "Install the app",
    description:
      "Download and install Webvium VPN on your Android device. Follow the installation prompts to get started.",
  },
  {
    title: "Choose a VPN server",
    description:
      "Open Webvium VPN and browse the available public VPN servers. Pick a server that suits your connection needs.",
  },
  {
    title: "Connect and browse",
    description:
      "Tap Connect and approve Android's VPN connection request. Once connected, your device traffic is routed through the selected VPN server.",
  },
];

const resources = [
  {
    label: "Download Webvium Browser on Uptodown",
    href: "https://webvium-vpn.en.uptodown.com/android",
  },
  { label: "Follow Webvium on GitHub", href: "https://github.com/webvium" },
  {
    label: "Follow Webvium on Facebook",
    href: "https://facebook.com/the.webvium.project",
  },
  {
    label: "Follow Webvium on YouTube",
    href: "https://youtube.com/@webvium",
  },
  {
    label: "Privacy Policy",
    href: "https://www.melvinjonesrepol.com/legal/privacy-policy",
  },
  {
    label: "Terms of Service",
    href: "https://www.melvinjonesrepol.com/legal/terms-of-service",
  },
];

const gallery = [
  "/images/477e7baf-013e-454d-8b3a-926fd77fe328.jpeg",
  "/images/01218a83-7450-4286-b025-cb73ea70414f.jpeg",
  "/images/277bcfb6-bd60-4172-a660-8adf5446d4eb.jpeg",
  "/images/4ed837c0-6cef-45e8-a95d-43ce708655f1.jpeg",
];

const requirements = [
  { label: "Operating system", value: "Android 5.0 (Lollipop) and later" },
  { label: "Install size", value: "About 200 KB" },
  { label: "Rendering engine", value: "Android System WebView (Chromium)" },
  { label: "Price", value: "Free, no in-app purchases" },
  { label: "Account", value: "Not required" },
  { label: "Language", value: "English" },
  { label: "Developer", value: "Melvin Jones Repol" },
];

const faqs = [
  {
    question: "What is Webvium VPN?",
    answer:
      "Webvium VPN is a free, lightweight VPN application for Android, developed independently by the creators of Webvium Browser. It lets you browse a catalog of publicly available VPN servers, connect with ease, and use a VPN without creating an account.",
  },
  {
    question: "Why is Webvium VPN so small?",
    answer:
      "Webvium VPN is built to stay lightweight, avoiding unnecessary dependencies, bundled services, and resource-heavy components. The focus is on providing essential VPN functionality without unnecessary overhead.",
  },
  {
    question: "Where can I download Webvium VPN?",
    answer:
      "Webvium VPN is distributed through its official website and supported third-party download platforms. Google Play availability is currently limited by developer account requirements for VPN applications.",
  },
  {
    question: "Why is Webvium VPN not available on Google Play?",
    answer:
      "Google Play requires developers publishing applications approved to use Android's VpnService API to register under an Organization developer account. Webvium VPN relies on this Android API to establish device-level VPN connections. Our current developer account is registered as a Personal account, which does not meet this requirement. We would need to register and verify an eligible Organization account before publishing Webvium VPN on Google Play. This is a developer account requirement, not a technical limitation of the application.",
  },
  {
    question: "Does Webvium VPN require an account?",
    answer:
      "No. You can use Webvium VPN without creating an account or registering with an email address. Simply install the app, browse the available servers, and connect.",
  },
  {
    question: "How do I connect to a VPN server?",
    answer:
      "Open Webvium VPN, browse the available public VPN servers, and select one. Tap Connect and approve Android's VPN connection request when prompted. Once connected, your device traffic is routed through the selected VPN server.",
  },
  {
    question: "Are the VPN servers free?",
    answer:
      "Webvium VPN provides access to a catalog of publicly available VPN servers. Availability, connection reliability, and performance depend on the individual server and its operator.",
  },
  {
    question: "Does Webvium VPN collect my browsing history?",
    answer:
      "Webvium VPN is designed with privacy in mind. It does not collect browsing history, personal information, analytics, or tracking data. However, the operators of third-party VPN servers may have their own logging and privacy practices.",
  },
  {
    question: "Is Webvium VPN safe to use?",
    answer:
      "Webvium VPN uses Android's native VpnService API to establish VPN connections. However, your privacy and security also depend on the selected VPN server and its operator. Always consider the server's trustworthiness before routing your traffic through it.",
  },
  {
    question: "Can I use Webvium VPN on any Android device?",
    answer:
      "Webvium VPN supports Android 5.0 and later. Your device must also support Android's VPN functionality to establish a connection.",
  },
  {
    question: "Does Webvium VPN slow down my internet?",
    answer:
      "VPN connections can introduce additional latency and reduce connection speeds depending on the server location, server capacity, network conditions, and distance between you and the server. Performance varies between servers.",
  },
  {
    question: "Can I switch between VPN servers?",
    answer:
      "Yes. You can browse the available server catalog and select another server whenever you want. Disconnect from your current connection before switching if required.",
  },
  {
    question: "Is Webvium VPN open source?",
    answer:
      "Webvium VPN's source code is currently private. Related projects and tools from the Webvium ecosystem may be available publicly on GitHub.",
  },
];

const section = "flex min-h-screen flex-col justify-center px-5 py-24";
const sectionAlt = `${section} bg-surface`;
const innerClass = "mx-auto w-full max-w-5xl";

export default function WebviumBrowser() {
  return (
    <div>
      <JsonLd
        data={[
          organization,
          founder,
          {
            ...browserApp,
            description:
              "A free, lightweight Android web browser of about 300 KB with a built-in adblocker, smart search, experimental user script extensions, and no account required.",
            featureList: features.map((feature) => feature.title),
          },
          faqPage(faqs),
        ]}
      />

      <section className={`${section} relative overflow-hidden`}>
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" />
        <div
          className={`relative ${innerClass} grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_20rem]`}
        >
          <div>
            <Reveal
              as="h1"
              delay={80}
              className="text-4xl font-semibold leading-tight sm:text-6xl lg:text-5xl"
            >
              Webvium VPN: a fast Android VPN in about 200 KB
            </Reveal>
            <Reveal
              as="p"
              delay={160}
              className="mt-6 max-w-2xl text-base text-muted sm:text-lg"
            >
              Webvium VPN brings a clean, lightweight experience for private
              browsing, with a catalog of publicly available VPN servers and
              simple one-tap connections. It needs no account, runs on Android
              5.0 and later, and is built with privacy and simplicity in mind.
            </Reveal>
            <Reveal
              delay={240}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href="/downloads"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-contrast transition-transform hover:scale-[1.03] active:scale-95"
              >
                <FontAwesomeIcon icon={faDownload} />
                Download for Android
              </Link>
              <Link
                href="#features"
                className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 font-medium transition-colors hover:bg-surface-2"
              >
                View all features
              </Link>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <HeroMedia
              type="phones"
              shots={[
                {
                  src: "/images/477e7baf-013e-454d-8b3a-926fd77fe328.jpeg",
                  alt: "Webvium VPN",
                },
                {
                  src: "/images/01218a83-7450-4286-b025-cb73ea70414f.jpeg",
                  alt: "Webvium VPN",
                },
              ]}
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-surface px-5 py-12">
        <div className={innerClass}>
          <Reveal>
            <aside
              className="rounded-2xl border border-primary/20 bg-primary/5 p-6 sm:p-8"
              aria-labelledby="release-status-title"
            >
              <h2
                id="release-status-title"
                className="text-2xl font-semibold sm:text-3xl"
              >
                Webvium VPN is out on Uptodown
              </h2>
              <p className="mt-4 max-w-3xl text-muted">
                Webvium VPN is now available on Uptodown. Download the latest
                version and explore a lightweight VPN experience with a catalog
                of publicly available servers and simple connections.
              </p>
              <p className="mt-4 max-w-3xl text-sm text-muted">
                Uptodown is currently the distribution platform for Webvium VPN.
                Future releases and updates will be made available through the
                supported download channels.
              </p>
            </aside>
          </Reveal>
        </div>
      </section>

      <section className={sectionAlt}>
        <div className={innerClass}>
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            What is Webvium VPN?
          </Reveal>
          <div className="mt-6 max-w-2xl space-y-5 text-muted">
            <Reveal as="p" delay={80}>
              Webvium VPN is a lightweight Android VPN application built
              independently by Melvin Jones Repol. It was created with a
              straightforward goal: make VPN connections simple, accessible, and
              privacy-conscious without unnecessary complexity.
            </Reveal>
            <Reveal as="p" delay={140}>
              Built around Android's native VpnService API, Webvium VPN provides
              a way to connect to publicly available VPN servers without
              requiring complicated manual configurations. Browse the available
              server catalog, choose a connection, and get started with just a
              few taps.
            </Reveal>
            <Reveal as="p" delay={200}>
              Many VPN applications come bundled with subscriptions,
              registration requirements, and unnecessary features. Webvium takes
              a different approach. No account creation, no unnecessary
              tracking, and no cluttered interface. Just the essential tools for
              managing your VPN connections.
            </Reveal>
            <Reveal as="p" delay={260}>
              The interface is designed around simplicity, with a clean
              light/dark appearance, straightforward server browsing, and
              uncomplicated connection controls. Lightweight by design, Webvium
              VPN keeps the experience accessible even on older Android devices.
            </Reveal>
            <Reveal as="p" delay={320}>
              Webvium VPN is independently developed and distributed through
              Uptodown, continuing the Webvium project's commitment to building
              practical, lightweight software without unnecessary overhead.
            </Reveal>
          </div>
        </div>
      </section>

      <section id="features" className={section}>
        <div className={innerClass}>
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            Webvium VPN features
          </Reveal>
          <Reveal as="p" delay={80} className="mt-3 max-w-2xl text-muted">
            Everything below is included in the app. There are no paid tiers, no
            required extensions, and no separate downloads.
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {features.map((feature, i) => (
              <Reveal
                key={feature.title}
                delay={(i % 2) * 80}
                className="card p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <FontAwesomeIcon icon={feature.icon} />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted">{feature.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={sectionAlt}>
        <div className={innerClass}>
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            Screenshots of Webvium VPN on Android
          </Reveal>
          <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {gallery.map((src, i) => (
              <Reveal
                key={src}
                delay={i * 60}
                className="card relative flex h-80 w-44 shrink-0 snap-start flex-col justify-end overflow-hidden"
              >
                <Image
                  src={src}
                  alt={`Webvium Browser for Android, screenshot ${i + 1} of ${gallery.length}`}
                  fill
                  sizes="176px"
                  className="object-cover"
                />
                <span className="relative m-3 rounded-full bg-background/70 px-2 py-1 text-xs text-muted">
                  {String(i + 1).padStart(2, "0")} / {gallery.length}
                </span>
              </Reveal>
            ))}
          </div>
          <span className="mt-10 text-sm text-muted">
            Screenshots may not reflect the latest version.
          </span>
        </div>
      </section>

      <section className={section}>
        <div className={innerClass}>
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            System requirements and app details
          </Reveal>
          <Reveal as="p" delay={80} className="mt-3 max-w-2xl text-muted">
            No account, no sign-up, and nothing to configure before you start.
          </Reveal>
          <dl className="card mt-10 overflow-hidden">
            {requirements.map((req, i) => (
              <Reveal
                key={req.label}
                delay={i * 60}
                className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 last:border-b-0"
              >
                <dt className="text-sm text-muted">{req.label}</dt>
                <dd className="text-right text-sm font-medium">{req.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className={sectionAlt}>
        <div className={innerClass}>
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            How to install Webvium VPN
          </Reveal>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2">
            {steps.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                delay={(i % 2) * 80}
                className="card p-6"
              >
                <span className="text-sm font-semibold text-primary">
                  Step {i + 1}
                </span>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className={section}>
        <div className="mx-auto w-full max-w-2xl">
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            Webvium VPN questions
          </Reveal>
          <Reveal delay={120} className="mt-12">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <section className={sectionAlt}>
        <div className={innerClass}>
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            Resources and links
          </Reveal>
          <div className="card mt-10 overflow-hidden">
            {resources.map((resource, i) => (
              <Reveal key={resource.label} delay={i * 50}>
                <Link
                  href={resource.href}
                  className="group flex items-center justify-between gap-4 border-b border-border px-5 py-4 last:border-b-0 transition-colors hover:bg-surface-2"
                >
                  <span className="text-sm">{resource.label}</span>
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className="shrink-0 text-muted transition-colors group-hover:text-primary"
                  />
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
            Try Webvium VPN on your phone
          </Reveal>
          <Reveal
            as="p"
            delay={80}
            className="mx-auto mt-5 max-w-md text-muted"
          >
            Free on Uptodown. Installs in seconds on Android 5.0 and later.
          </Reveal>
          <Reveal delay={160} className="mt-10">
            <Link
              href="/downloads"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-medium text-primary-contrast transition-transform hover:scale-[1.03] active:scale-95"
            >
              <FontAwesomeIcon icon={faDownload} />
              Download now
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
