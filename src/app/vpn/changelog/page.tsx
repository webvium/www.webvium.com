import { Metadata } from "next";
import Changelog, {
  changelogMetadata,
  Release,
} from "@/components/ui/Changelog";

const path = "/changelog/vpn";
const title = "Webvium VPN Changelog and Release History";
const description =
  "Webvium VPN release history for Android, covering versions 1.0 and 1.1 and the status of the rework.";

export const metadata: Metadata = changelogMetadata(path, title, description);

const releases: Release[] = [
  {
    version: "1.3",
    date: "December 2026",
    isoDate: "2026-12",
    title: "A new Webvium VPN",
    description:
      "Introducing a completely refreshed Webvium VPN with a redesigned interface, improved user experience, and a lighter, more streamlined approach to browsing through VPN servers.",
  },
  {
    version: "1.1",
    date: "March 2022",
    isoDate: "2022-03",
    title: "Version 1.1",
    description:
      "Listed on Uptodown on March 3, 2022, for Android 5.0 and later. Detailed release notes are not available for this version.",
  },
  {
    version: "1.0",
    date: "December 2021",
    isoDate: "2021-12",
    title: "First release",
    description:
      "The initial release of Webvium VPN: a lightweight Android VPN of about 7 MB with dark theme support, for Android 5.0 and later.",
  },
];

export default function VpnChangelog() {
  return (
    <Changelog
      path={path}
      title={title}
      description={description}
      heading="Built for connection."
      subheading="Simple. Lightweight. Private."
      intro="Webvium VPN release notes: the updates, improvements, and ideas behind a simpler way to connect through VPN servers."
      releases={releases}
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
      closingTitle="Just getting started."
      closingText="Webvium VPN is built with a focus on simplicity, privacy, and a lightweight experience. More improvements are on the way."
      cta={{ label: "View on GitHub", href: "https://github.com/webvium" }}
    />
  );
}
