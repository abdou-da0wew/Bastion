import { Metadata } from "next";
import { notFound } from "next/navigation";
import { FileDetailClient } from "./file-detail-client";

export const metadata: Metadata = {
  title: "File Details",
};

interface FileDetailPageProps {
  params: Promise<{ id: string }>;
}

// Placeholder data fetch — replace with real API call
async function getFile(id: string) {
  const files = [
    {
      id: "1",
      originalName: "hero-banner.webp",
      mimeType: "image/webp",
      sizeBytes: 245760,
      extension: ".webp",
      hash: "a3f5b8c2d1e4f7a6b0c3d5e8f1a4b7c0",
      url: "https://cdn.bastion.dev/hero-banner.webp",
      status: "active" as const,
      downloads: 342,
      createdAt: "2026-07-19T14:30:00Z",
      updatedAt: "2026-07-19T14:30:00Z",
      config: {
        allowedDomains: ["example.com", "app.example.com"],
        blockedDomains: [],
        allowedUserAgents: [],
        blockedUserAgents: ["curl/7.*", "wget/1.*"],
        allowedIPs: [],
        blockedIPs: [],
        maxRequestsPerDay: 10000,
        maxRequestsPerHour: 1000,
        maxRequestsPerMinute: 100,
        requireAuth: false,
        requireApiKey: false,
        refererCheck: true,
        corsEnabled: true,
        cacheTTL: 86400,
        hotlinkProtection: true,
      },
    },
  ];

  return files.find((f) => f.id === id) || null;
}

export default async function FileDetailPage({
  params,
}: FileDetailPageProps) {
  const { id } = await params;
  const file = await getFile(id);

  if (!file) {
    notFound();
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <FileDetailClient file={file as any} />
    </div>
  );
}
