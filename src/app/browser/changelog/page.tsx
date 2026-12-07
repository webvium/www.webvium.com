import Changelog, {
  changelogMetadata,
  Release,
} from "@/components/ui/Changelog";
import { Metadata } from "next";

const path = "/changelog";
const title = "Webvium Browser Changelog and Release Notes";
const description =
  "Webvium Browser release notes for Android: new features and improvements from the 3.0 rework to Webvium 4.";

export const metadata: Metadata = changelogMetadata(path, title, description);

const releases: Release[] = [
  {
    version: "4.0.3",
    date: "December 2026",
    isoDate: "2026-12",
    title: "Webvium 4",
    description: "Includes multiple bug fixes and several improvements.",
  },
  {
    version: "4.0.0",
    date: "September 2026",
    isoDate: "2026-09",
    title: "A new Webvium",
    description:
      "A major update with a new interface and user experience: a calm light/dark theme, smart search with suggestions and voice search, an adblocker with live per-page counts and a per-site switch, experimental user script extensions, a single menu for everyday tools, and a Manage Space screen. Webvium 4 also uses a new package name and is released on Google Play, with Uptodown following Play Store releases as a separately signed build.",
  },
  {
    version: "3.1.3",
    date: "February 2026",
    isoDate: "2026-02",
    title: "Better reporting",
    description:
      "Introduced an in-app reporting system for bug reports and feedback, replacing the previous email-based reporting flow. Crash logs can now be passed directly to the report screen.",
  },
  {
    version: "3.1.2",
    date: "January 2026",
    isoDate: "2026-01",
    title: "Better tabs",
    description:
      "Introduced a dedicated tab manager with persistent tab state, SQLite-based tab and favicon storage, improved tab switching, and better restoration of browsing sessions.",
  },
  {
    version: "3.1.1",
    date: "January 2026",
    isoDate: "2026-01",
    title: "Smarter search",
    description:
      "Improved search across history, bookmarks, and downloads, added automatic update checking, improved user agent compatibility, and introduced update notifications on the homepage.",
  },
  {
    version: "3.1.0",
    date: "January 2026",
    isoDate: "2026-01",
    title: "News discovery",
    description:
      "Added optional news discovery to the homepage with RSS-based feeds and local caching, alongside improvements to bookmarks, shortcuts, and recently visited pages.",
  },
  {
    version: "3.0.7",
    date: "November 2025",
    isoDate: "2025-11",
    title: "Developer tools",
    description:
      "Improved the developer experience with a dedicated DevTools window, better search behavior, basic SpeechSynthesis support, and a cleaner web context menu.",
  },
  {
    version: "3.0.5",
    date: "November 2025",
    isoDate: "2025-11",
    title: "Persistent browsing",
    description:
      "Introduced persistent tab handling, recently visited websites on the homepage, improved homepage searching, and a new approach to managing the tab queue.",
  },
  {
    version: "3.0.x",
    date: "November 2025",
    isoDate: "2025-11",
    title: "Privacy controls",
    description:
      "Added support for Do Not Track and Global Privacy Control signals, improved request interception, and introduced support for multiple Webvium instances.",
  },
  {
    version: "3.0.x",
    date: "September 2025",
    isoDate: "2025-09",
    title: "Built-in ad blocking",
    description:
      "Introduced EasyList support for built-in ad blocking, giving Webvium a cleaner browsing experience without depending on browser extensions.",
  },
  {
    version: "3.0.x",
    date: "2025",
    isoDate: "2025",
    title: "Rolling releases",
    description:
      "Webvium moved toward a rolling-release development model, allowing improvements and fixes to be delivered continuously instead of relying on traditional release cycles.",
  },
  {
    version: "3.0.x",
    date: "2025",
    isoDate: "2025",
    title: "The new Webvium",
    description:
      "A major rework of Webvium introduced a renewed foundation focused on performance, simplicity, privacy, and a more maintainable codebase.",
  },
];

export default function BrowserChangelog() {
  return (
    <Changelog
      path={path}
      title={title}
      description={description}
      heading="Built over time."
      subheading="Improved with every release."
      intro="Webvium Browser release notes: the changes, improvements, and ideas that have shaped it into the browser it is today."
      releases={releases}
      shots={[
        {
          src: "/images/02-screenshot-1080x1920.png",
          alt: "Webvium 4 search suggestions from history and the web",
        },
        {
          src: "/images/05-screenshot-1080x1920.png",
          alt: "Webvium 4 tab sheet with a private tab option",
        },
      ]}
      closingTitle="Still building."
      closingText="Webvium continues to evolve through small improvements, new ideas, and years of independent development."
      cta={{ label: "View on GitHub", href: "https://github.com/webvium" }}
    />
  );
}
