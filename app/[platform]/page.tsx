import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlatformExperience } from "@/components/platform-experience";
import {
  platformKeys,
  platforms,
  type PlatformKey,
} from "@/lib/platforms";

type PageProps = { params: Promise<{ platform: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return platformKeys.map((platform) => ({ platform }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { platform } = await params;
  if (!platformKeys.includes(platform as PlatformKey)) return {};
  const config = platforms[platform as PlatformKey];

  return {
    title: `${config.name} | 3 LowKee Live`,
    description: config.description,
  };
}

export default async function PlatformPage({ params }: PageProps) {
  const { platform } = await params;
  if (!platformKeys.includes(platform as PlatformKey)) notFound();

  return <PlatformExperience platform={platform as PlatformKey} />;
}
