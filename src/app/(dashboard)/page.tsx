import { Metadata } from "next";
import Link from "next/link";
import { Upload, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { formatDate, formatBytes, cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Overview",
};

// Placeholder data — replace with real data fetching
const placeholderData = {
  totalFiles: 23,
  totalStorage: 52428800,
  totalDownloads: 1423,
  activeRules: 7,
};

const recentFiles = [
  {
    id: "1",
    name: "hero-banner.webp",
    size: 245760,
    status: "active" as const,
    createdAt: "2026-07-19T14:30:00Z",
    downloads: 342,
  },
  {
    id: "2",
    name: "bundle.js",
    size: 1048576,
    status: "active" as const,
    createdAt: "2026-07-18T10:15:00Z",
    downloads: 189,
  },
  {
    id: "3",
    name: "styles.css",
    size: 32768,
    status: "active" as const,
    createdAt: "2026-07-17T08:00:00Z",
    downloads: 567,
  },
  {
    id: "4",
    name: "logo.svg",
    size: 8192,
    status: "disabled" as const,
    createdAt: "2026-07-15T16:45:00Z",
    downloads: 89,
  },
  {
    id: "5",
    name: "background.jpg",
    size: 3145728,
    status: "active" as const,
    createdAt: "2026-07-14T12:00:00Z",
    downloads: 236,
  },
];

const recentLogs = [
  {
    id: "1",
    action: "file.upload",
    actor: "abdou@bastion.cdn",
    timestamp: "2026-07-20T09:30:00Z",
    success: true,
  },
  {
    id: "2",
    action: "file.access",
    actor: "abdou@bastion.cdn",
    timestamp: "2026-07-20T09:28:00Z",
    success: true,
  },
  {
    id: "3",
    action: "config.update",
    actor: "abdou@bastion.cdn",
    timestamp: "2026-07-20T09:25:00Z",
    success: true,
  },
  {
    id: "4",
    action: "file.delete",
    actor: "abdou@bastion.cdn",
    timestamp: "2026-07-20T08:15:00Z",
    success: false,
  },
  {
    id: "5",
    action: "file.upload",
    actor: "abdou@bastion.cdn",
    timestamp: "2026-07-19T22:00:00Z",
    success: true,
  },
];

const statusVariant: Record<string, "default" | "secondary" | "outline"> = {
  active: "default",
  disabled: "secondary",
  pending: "outline",
};

const statusColors: Record<string, string> = {
  active: "bg-emerald-500/10 text-emerald-500",
  disabled: "bg-muted text-muted-foreground",
  pending: "bg-amber-500/10 text-amber-500",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Welcome back, Abdou
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Here&apos;s what&apos;s happening with your files today.
          </p>
        </div>
        <Button render={<Link href="/dashboard/upload" />}>
          <Upload className="mr-2 h-4 w-4" />
          Quick Upload
        </Button>
      </div>

      {/* Stats */}
      <StatsCards data={placeholderData} />

      {/* Two-column layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent files */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Files</CardTitle>
              <CardDescription>Last 5 uploaded files</CardDescription>
            </div>
            <Button variant="ghost" size="sm" render={<Link href="/dashboard/files" />}>
              View All
              <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentFiles.map((file) => (
                <Link
                  key={file.id}
                  href={`/dashboard/files/${file.id}`}
                  className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-accent"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatBytes(file.size)} &middot; {file.downloads} downloads
                    </p>
                  </div>
                  <div className="text-right text-xs text-muted-foreground hidden sm:block">
                    {formatDate(file.createdAt)}
                  </div>
                  <Badge
                    variant={statusVariant[file.status]}
                    className={cn("ml-2", statusColors[file.status])}
                  >
                    {file.status}
                  </Badge>
                </Link>
              ))}
              {recentFiles.length === 0 && (
                <div className="py-8 text-center text-sm text-muted-foreground">
                  No files uploaded yet.
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent audit logs */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest audit log entries</CardDescription>
            </div>
            <Button variant="ghost" size="sm" render={<Link href="/dashboard/logs" />}>
              View All
              <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-center gap-3 rounded-lg p-2"
                >
                  <div
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full",
                      log.success ? "bg-emerald-500" : "bg-destructive"
                    )}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{log.action}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {log.actor}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {formatDate(log.timestamp)}
                  </span>
                </div>
              ))}
              {recentLogs.length === 0 && (
                <div className="py-8 text-center text-sm text-muted-foreground">
                  No activity yet.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
