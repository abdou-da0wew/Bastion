"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Key,
  Copy,
  Check,
  HardDrive,
  FileIcon,
  BarChart3,
  Moon,
  Sun,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import { formatBytes } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useTheme } from "next-themes";

const currentUser = {
  name: "Abdou",
  email: "abdou@bastion.cdn",
  apiKey: "bastion_b8a2f3c1d9e4f7a6b0c3d5e8f1a4b7c0",
  quota: {
    filesUsed: 23,
    maxFiles: 1000,
    storageUsed: 52428800,
    maxStorage: 524288000,
    requestsUsed: 89432,
    maxRequests: 100000,
  },
};

export function SettingsClient() {
  const { theme, setTheme } = useTheme();
  const [apiCopied, setApiCopied] = useState(false);
  const [name, setName] = useState(currentUser.name);

  const copyApiKey = () => {
    navigator.clipboard.writeText(currentUser.apiKey);
    setApiCopied(true);
    setTimeout(() => setApiCopied(false), 2000);
  };

  const quotaItems = [
    {
      label: "Files Used",
      used: currentUser.quota.filesUsed,
      max: currentUser.quota.maxFiles,
      icon: FileIcon,
      format: (v: number) => v.toLocaleString(),
    },
    {
      label: "Storage Used",
      used: currentUser.quota.storageUsed,
      max: currentUser.quota.maxStorage,
      icon: HardDrive,
      format: formatBytes,
    },
    {
      label: "Requests / Day",
      used: currentUser.quota.requestsUsed,
      max: currentUser.quota.maxRequests,
      icon: BarChart3,
      format: (v: number) => v.toLocaleString(),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your account and preferences.
        </p>
      </div>

      {/* Profile */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Profile
          </CardTitle>
          <CardDescription>
            Your account information. Email is read-only.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                value={currentUser.email}
                readOnly
                className="bg-muted"
              />
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Key className="h-4 w-4" />
              API Key
            </Label>
            <div className="flex items-center gap-2">
              <code className="flex-1 rounded-md border bg-muted px-3 py-2 text-sm font-mono truncate">
                {currentUser.apiKey}
              </code>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0"
                onClick={copyApiKey}
              >
                {apiCopied ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Use this key to authenticate API requests. Keep it secret.
            </p>
          </div>

          <div className="flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      {/* Quota */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HardDrive className="h-4 w-4" />
            Usage & Quota
          </CardTitle>
          <CardDescription>
            Your current usage across the platform.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {quotaItems.map((item) => {
            const Icon = item.icon;
            const percentage = Math.min(
              Math.round((item.used / item.max) * 100),
              100
            );
            const progressColor =
              percentage >= 90
                ? "bg-destructive"
                : percentage >= 70
                  ? "bg-amber-500"
                  : "bg-primary";
            return (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {item.format(item.used)} / {item.format(item.max)}
                  </span>
                </div>
                <Progress
                  value={percentage}
                  className={cn("h-2", progressColor)}
                />
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Theme */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {theme === "dark" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
            Theme
          </CardTitle>
          <CardDescription>
            Switch between dark and light mode.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">
                {theme === "dark" ? "Dark Mode" : "Light Mode"}
              </p>
              <p className="text-xs text-muted-foreground">
                {theme === "dark"
                  ? "Easier on the eyes at night."
                  : "Better for bright environments."}
              </p>
            </div>
            <Switch
              checked={theme === "dark"}
              onCheckedChange={(v) => setTheme(v ? "dark" : "light")}
            />
          </div>
        </CardContent>
      </Card>

      {/* Danger zone */}
      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-4 w-4" />
            Danger Zone
          </CardTitle>
          <CardDescription>
            Irreversible actions. Proceed with caution.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Delete Account</p>
              <p className="text-xs text-muted-foreground">
                Permanently delete your account and all associated data.
              </p>
            </div>
            <Dialog>
               <DialogTrigger>
                <Button variant="destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Account
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Are you sure?</DialogTitle>
                  <DialogDescription>
                    This action cannot be undone. All your files, configurations,
                    and data will be permanently deleted.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button variant="destructive">
                    Yes, Delete Everything
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
