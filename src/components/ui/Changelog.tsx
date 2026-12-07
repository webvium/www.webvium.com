import { Metadata } from "next";
import Link from "next/link";
import type { ComponentProps } from "react";
import Reveal from "@/components/common/Reveal";
import HeroMedia from "@/components/common/HeroMedia";
import JsonLd, { organization } from "@/components/common/metadata/JsonLd";

const siteUrl = "https://www.webvium.com";
export interface Release {
  version: string;
  date: string;
  isoDate: string;
  title: string;
  description: string;
}

interface Props {
  path: string;
  title: string;
  description: string;
  heading: string;
  subheading: string;
  intro: string;
  releases: Release[];
  shots?: Extract<
    ComponentProps<typeof HeroMedia>,
    { type: "phones" }
  >["shots"];
  closingTitle: string;
  closingText: string;
  cta: { label: string; href: string };
}

export function changelogMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = `${siteUrl}${path}`;
  const image = `${siteUrl}/images/webvium-banner.png`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Webvium",
      images: [
        {
          url: image,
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
      title,
      description,
      images: [image],
      creator: "@mrepol742",
    },
  };
}

const anchor = (item: Release) =>
  `v${item.version}-${item.title}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function Changelog({
  path,
  title,
  description,
  heading,
  subheading,
  intro,
  releases,
  shots,
  closingTitle,
  closingText,
  cta,
}: Props) {
  const url = `${siteUrl}${path}`;
  const data: ComponentProps<typeof JsonLd>["data"] = [
    organization,
    {
      "@type": "CollectionPage",
      name: title,
      description,
      url,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: releases.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `${item.version}: ${item.title}`,
          url: `${url}#${anchor(item)}`,
        })),
      },
    },
  ];

  return (
    <main>
      <JsonLd data={data} />

      <section className="relative flex min-h-screen items-center overflow-hidden px-5 py-24">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" />

        <div
          className={`relative mx-auto grid w-full max-w-5xl items-center gap-14 ${shots ? "lg:grid-cols-[minmax(0,1fr)_20rem]" : ""}`}
        >
          <div>
            <Reveal
              as="h1"
              delay={80}
              className="mt-6 text-4xl font-semibold leading-tight sm:text-6xl lg:text-5xl"
            >
              {heading}
              <span className="block text-muted">{subheading}</span>
            </Reveal>

            <Reveal
              as="p"
              delay={160}
              className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg"
            >
              {intro}
            </Reveal>
          </div>

          {shots && (
            <Reveal delay={200}>
              <HeroMedia type="phones" shots={shots} />
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-surface px-5 py-24">
        <div className="mx-auto w-full max-w-3xl">
          <Reveal as="h2" className="text-3xl font-semibold sm:text-4xl">
            Releases
          </Reveal>

          <div className="relative mt-12">
            <div className="absolute bottom-0 left-[5px] top-0 w-px bg-border" />

            <div className="space-y-12">
              {releases.map((item, i) => (
                <Reveal
                  key={anchor(item)}
                  delay={i * 60}
                  className="relative pl-8"
                >
                  <span className="absolute left-0 top-2 h-[11px] w-[11px] rounded-full border-2 border-primary bg-surface" />

                  <article id={anchor(item)} className="scroll-mt-24">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-mono text-sm font-semibold text-primary">
                        v{item.version}
                      </span>

                      <time
                        dateTime={item.isoDate}
                        className="text-sm text-muted"
                      >
                        {item.date}
                      </time>
                    </div>

                    <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative flex min-h-screen items-center overflow-hidden px-5 py-24">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" />

        <div className="relative mx-auto w-full max-w-2xl text-center">
          <Reveal as="h2" className="text-3xl font-semibold sm:text-5xl">
            {closingTitle}
          </Reveal>

          <Reveal
            as="p"
            delay={80}
            className="mx-auto mt-5 max-w-lg text-muted"
          >
            {closingText}
          </Reveal>

          <Reveal delay={160} className="mt-8">
            <Link
              href={cta.href}
              className="inline-flex rounded-full bg-primary px-6 py-3 font-medium text-primary-contrast transition-transform hover:scale-[1.03] active:scale-95"
            >
              {cta.label}
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
