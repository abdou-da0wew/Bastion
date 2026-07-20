"use client";

import { useState } from "react";
import {
  Shield,
  Users,
  FileIcon,
  HardDrive,
  BarChart3,
  Search,
  MoreHorizontal,
  ShieldCheck,
  ShieldOff,
  Trash2,
  Server,
  Sliders,
} from "lucide-react";
import { formatBytes, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface UserEntry {
  id: string;
  email: string;
  role: "user" | "admin";
  filesCount: number;
  storageUsed: number;
  status: "active" | "disabled";
}

const placeholderUsers: UserEntry[] = [
  { id: "u1", email: "abdou@bastion.cdn", role: "admin", filesCount: 23, storageUsed: 52428800, status: "active" },
  { id: "u2", email: "alice@example.com", role: "user", filesCount: 12, storageUsed: 15728640, status: "active" },
  { id: "u3", email: "bob@example.com", role: "user", filesCount: 5, storageUsed: 5242880, status: "active" },
  { id: "u4", email: "charlie@example.com", role: "user", filesCount: 0, storageUsed: 0, status: "disabled" },
  { id: "u5", email: "dave@example.com", role: "user", filesCount: 8, storageUsed: 10485760, status: "active" },
];

const systemConfig = {
  maxFileSize: 10 * 1024 * 1024,
  allowedTypesCount: 21,
  blockedExtensionsCount: 40,
};

export function AdminClient() {
  const [search, setSearch] = useState("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<string | null>(null);
  const [users, setUsers] = useState(placeholderUsers);

  const filtered = users.filter((u) =>
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    totalUsers: users.length,
    totalFiles: users.reduce((s, u) => s + u.filesCount, 0),
    totalStorage: users.reduce((s, u) => s + u.storageUsed, 0),
    totalRequests: 89432,
  };

  const toggleUserStatus = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === "active" ? "disabled" : "active" }
          : u
      )
    );
  };

  const promoteUser = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, role: u.role === "admin" ? "user" : "admin" }
          : u
      )
    );
  };

  const deleteUser = (userId: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    setDeleteDialogOpen(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Admin Panel</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage users and system configuration.
        </p>
      </div>

      {/* System stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Users", value: stats.totalUsers.toString(), icon: Users },
          {
            label: "Total Files",
            value: stats.totalFiles.toLocaleString(),
            icon: FileIcon,
          },
          {
            label: "Total Storage",
            value: formatBytes(stats.totalStorage),
            icon: HardDrive,
          },
          {
            label: "Total Requests",
            value: stats.totalRequests.toLocaleString(),
            icon: BarChart3,
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-semibold tracking-tight">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Users table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                User Management
              </CardTitle>
              <CardDescription>
                View and manage registered users.
              </CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Files</TableHead>
                <TableHead className="text-right">Storage</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-16 text-center">
                    <Users className="mx-auto h-8 w-8 text-muted-foreground/50 mb-2" />
                    <p className="text-sm text-muted-foreground">
                      No users found.
                    </p>
                  </TableCell>
                </TableRow>
              )}
              {filtered.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.email}</TableCell>
                  <TableCell>
                    {user.role === "admin" ? (
                      <Badge className="bg-purple-500/10 text-purple-500">
                        <Shield className="mr-1 h-3 w-3" />
                        Admin
                      </Badge>
                    ) : (
                      <Badge variant="secondary">User</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {user.filesCount}
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs">
                    {formatBytes(user.storageUsed)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        user.status === "active" ? "default" : "secondary"
                      }
                      className={
                        user.status === "active"
                          ? "bg-emerald-500/10 text-emerald-500"
                          : "bg-muted text-muted-foreground"
                      }
                    >
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                       <DropdownMenuTrigger>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => promoteUser(user.id)}>
                          {user.role === "admin" ? (
                            <>
                              <ShieldOff className="mr-2 h-4 w-4" />
                              Remove Admin
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="mr-2 h-4 w-4" />
                              Promote to Admin
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => toggleUserStatus(user.id)}
                        >
                          {user.status === "active" ? (
                            <>
                              <ShieldOff className="mr-2 h-4 w-4" />
                              Disable User
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="mr-2 h-4 w-4" />
                              Enable User
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <Dialog
                          open={deleteDialogOpen === user.id}
                          onOpenChange={(open) =>
                            setDeleteDialogOpen(open ? user.id : null)
                          }
                        >
                           <DialogTrigger>
                            <DropdownMenuItem
                              className="text-destructive focus:text-destructive"
                              onSelect={(e) => e.preventDefault()}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete User
                            </DropdownMenuItem>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Delete User</DialogTitle>
                              <DialogDescription>
                                This will permanently delete {user.email} and
                                all their files. This cannot be undone.
                              </DialogDescription>
                            </DialogHeader>
                            <DialogFooter>
                              <Button
                                variant="outline"
                                onClick={() => setDeleteDialogOpen(null)}
                              >
                                Cancel
                              </Button>
                              <Button
                                variant="destructive"
                                onClick={() => deleteUser(user.id)}
                              >
                                Delete
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Server config */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="h-4 w-4" />
            Server Configuration
          </CardTitle>
          <CardDescription>
            Global system settings (read-only).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border p-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                <Sliders className="h-4 w-4" />
                Max File Size
              </div>
              <p className="text-lg font-semibold">
                {formatBytes(systemConfig.maxFileSize)}
              </p>
            </div>
            <div className="rounded-lg border p-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                <FileIcon className="h-4 w-4" />
                Allowed MIME Types
              </div>
              <p className="text-lg font-semibold">
                {systemConfig.allowedTypesCount}
              </p>
            </div>
            <div className="rounded-lg border p-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                <Shield className="h-4 w-4" />
                Blocked Extensions
              </div>
              <p className="text-lg font-semibold">
                {systemConfig.blockedExtensionsCount}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
