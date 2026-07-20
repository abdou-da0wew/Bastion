"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Globe,
  Hash,
  Clock,
  Shield,
  Key,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { UploadZone } from "@/components/dashboard/upload-zone";

export function UploadPageClient() {
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [advanced, setAdvanced] = useState({
    allowedDomains: "",
    maxRequestsPerDay: 10000,
    cacheTTL: 86400,
    hotlinkProtection: true,
    requireApiKey: false,
  });

  const recentUploads = [
    { name: "hero-banner.webp", date: "2 hours ago", size: "240 KB" },
    { name: "bundle.js", date: "1 day ago", size: "1 MB" },
    { name: "styles.css", date: "2 days ago", size: "32 KB" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Upload</h1>
        <p className="text-sm text-muted-foreground mt-1">
          upload files to your CDN. All files are scanned and delivered with
          per-file access rules.
        </p>
      </div>

      {/* Upload zone */}
      <Card>
        <CardHeader>
          <CardTitle>Upload Files</CardTitle>
          <CardDescription>
            Drag and drop files below or click to browse. Max 10MB per file.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UploadZone />

          {/* Advanced settings toggle */}
          <div className="mt-6">
            <button
              onClick={() => setAdvancedOpen(!advancedOpen)}
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {advancedOpen ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
              Advanced Settings
            </button>

            {advancedOpen && (
              <div className="mt-4 space-y-4 rounded-lg border p-4">
                <div className="space-y-2">
                  <Label htmlFor="domains" className="flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    Allowed Domains
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    One per line. Leave empty to allow all.
                  </p>
                  <textarea
                    id="domains"
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    placeholder="example.com&#10;app.example.com"
                    value={advanced.allowedDomains}
                    onChange={(e) =>
                      setAdvanced({ ...advanced, allowedDomains: e.target.value })
                    }
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label
                      htmlFor="rate"
                      className="flex items-center gap-2"
                    >
                      <Hash className="h-4 w-4" />
                      Max Requests / Day
                    </Label>
                    <Input
                      id="rate"
                      type="number"
                      value={advanced.maxRequestsPerDay}
                      onChange={(e) =>
                        setAdvanced({
                          ...advanced,
                          maxRequestsPerDay: parseInt(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ttl" className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Cache TTL (seconds)
                    </Label>
                    <Input
                      id="ttl"
                      type="number"
                      value={advanced.cacheTTL}
                      onChange={(e) =>
                        setAdvanced({
                          ...advanced,
                          cacheTTL: parseInt(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor="hotlink"
                      className="flex items-center gap-2"
                    >
                      <Shield className="h-4 w-4" />
                      Hotlink Protection
                    </Label>
                    <Switch
                      id="hotlink"
                      checked={advanced.hotlinkProtection}
                      onCheckedChange={(v) =>
                        setAdvanced({ ...advanced, hotlinkProtection: v })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor="apikey"
                      className="flex items-center gap-2"
                    >
                      <Key className="h-4 w-4" />
                      Require API Key
                    </Label>
                    <Switch
                      id="apikey"
                      checked={advanced.requireApiKey}
                      onCheckedChange={(v) =>
                        setAdvanced({ ...advanced, requireApiKey: v })
                      }
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Recent uploads */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Uploads</CardTitle>
          <CardDescription>Your most recent file uploads.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {recentUploads.map((file, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div>
                  <p className="text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {file.date} &middot; {file.size}
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  View
                </Button>
              </div>
            ))}
            {recentUploads.length === 0 && (
              <div className="py-8 text-center text-sm text-muted-foreground">
                No recent uploads.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
