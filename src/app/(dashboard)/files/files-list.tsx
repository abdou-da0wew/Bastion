"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  FileIcon,
  ImageIcon,
  FileText,
  Code,
  Film,
  FileArchive,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { cn, formatBytes, formatDate } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { FileCard } from "@/components/dashboard/file-card";

// Placeholder types
type FileStatus = "active" | "disabled" | "pending";

interface FileItem {
  id: string;
  name: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  extension: string;
  status: FileStatus;
  createdAt: string;
  downloads: number;
  url: string;
}

interface FilesListProps {
  initialSearch?: string;
  initialStatus?: string;
  initialType?: string;
  initialSort?: string;
  initialOrder?: "asc" | "desc";
  initialPage?: number;
}

// Placeholder data
const placeholderFiles: FileItem[] = [
  { id: "1", name: "hero-banner.webp", originalName: "hero-banner.webp", mimeType: "image/webp", sizeBytes: 245760, extension: ".webp", status: "active", createdAt: "2026-07-19T14:30:00Z", downloads: 342, url: "https://cdn.bastion.dev/1" },
  { id: "2", name: "bundle.js", originalName: "bundle.js", mimeType: "application/javascript", sizeBytes: 1048576, extension: ".js", status: "active", createdAt: "2026-07-18T10:15:00Z", downloads: 189, url: "https://cdn.bastion.dev/2" },
  { id: "3", name: "styles.css", originalName: "styles.css", mimeType: "text/css", sizeBytes: 32768, extension: ".css", status: "active", createdAt: "2026-07-17T08:00:00Z", downloads: 567, url: "https://cdn.bastion.dev/3" },
  { id: "4", name: "logo.svg", originalName: "logo.svg", mimeType: "image/svg+xml", sizeBytes: 8192, extension: ".svg", status: "disabled", createdAt: "2026-07-15T16:45:00Z", downloads: 89, url: "https://cdn.bastion.dev/4" },
  { id: "5", name: "background.jpg", originalName: "background.jpg", mimeType: "image/jpeg", sizeBytes: 3145728, extension: ".jpg", status: "active", createdAt: "2026-07-14T12:00:00Z", downloads: 236, url: "https://cdn.bastion.dev/5" },
  { id: "6", name: "animation.gif", originalName: "animation.gif", mimeType: "image/gif", sizeBytes: 5242880, extension: ".gif", status: "pending", createdAt: "2026-07-13T09:00:00Z", downloads: 45, url: "https://cdn.bastion.dev/6" },
  { id: "7", name: "data.json", originalName: "data.json", mimeType: "application/json", sizeBytes: 15360, extension: ".json", status: "active", createdAt: "2026-07-12T18:30:00Z", downloads: 890, url: "https://cdn.bastion.dev/7" },
  { id: "8", name: "icon-set.zip", originalName: "icon-set.zip", mimeType: "application/zip", sizeBytes: 10485760, extension: ".zip", status: "active", createdAt: "2026-07-11T11:00:00Z", downloads: 167, url: "https://cdn.bastion.dev/8" },
];

const PAGE_SIZE = 5;

const statusColors: Record<FileStatus, string> = {
  active: "bg-emerald-500/10 text-emerald-500",
  disabled: "bg-muted text-muted-foreground",
  pending: "bg-amber-500/10 text-amber-500",
};

function getFileTypeIcon(mimeType: string) {
  if (mimeType.startsWith("image/")) return ImageIcon;
  if (mimeType.startsWith("video/")) return Film;
  if (mimeType.includes("zip") || mimeType.includes("rar") || mimeType.includes("tar")) return FileArchive;
  if (mimeType.includes("javascript") || mimeType.includes("json") || mimeType.includes("css")) return Code;
  if (mimeType.startsWith("text/")) return FileText;
  return FileIcon;
}

export function FilesList({
  initialSearch = "",
  initialStatus = "",
  initialType = "",
  initialSort = "createdAt",
  initialOrder = "desc",
  initialPage = 1,
}: FilesListProps) {
  const router = useRouter();
  const [search, setSearch] = useState(initialSearch);
  const [statusFilter, setStatusFilter] = useState<string | null>(initialStatus ?? null);
  const [typeFilter, setTypeFilter] = useState<string | null>(initialType ?? null);
  const [sort, setSort] = useState(initialSort);
  const [order, setOrder] = useState(initialOrder);
  const [page, setPage] = useState(initialPage);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...placeholderFiles];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (f) =>
          f.originalName.toLowerCase().includes(q) ||
          f.mimeType.toLowerCase().includes(q) ||
          f.extension.toLowerCase().includes(q)
      );
    }
    if (statusFilter) {
      result = result.filter((f) => f.status === statusFilter);
    }
    if (typeFilter) {
      if (typeFilter === "image") result = result.filter((f) => f.mimeType.startsWith("image/"));
      else if (typeFilter === "code") result = result.filter((f) => f.mimeType.includes("javascript") || f.mimeType.includes("json") || f.mimeType.includes("css") || f.mimeType.includes("xml"));
      else if (typeFilter === "text") result = result.filter((f) => f.mimeType.startsWith("text/"));
      else if (typeFilter === "archive") result = result.filter((f) => f.mimeType.includes("zip") || f.mimeType.includes("rar") || f.mimeType.includes("tar"));
    }

    result.sort((a, b) => {
      let cmp = 0;
      if (sort === "name") cmp = a.originalName.localeCompare(b.originalName);
      else if (sort === "size") cmp = a.sizeBytes - b.sizeBytes;
      else if (sort === "downloads") cmp = a.downloads - b.downloads;
      else cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      return order === "desc" ? -cmp : cmp;
    });

    return result;
  }, [search, statusFilter, typeFilter, sort, order, placeholderFiles]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("");
    setTypeFilter("");
    setSort("createdAt");
    setOrder("desc");
    setPage(1);
  };

  const hasFilters = search || statusFilter || typeFilter;

  return (
    <div className="space-y-4">
      {/* Search + filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search files..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className={cn(showFilters && "bg-accent")}
          >
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filters
          </Button>
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <X className="mr-2 h-4 w-4" />
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <Card className="p-4">
          <div className="flex flex-wrap gap-3">
            <div className="w-40">
              <label className="mb-1 block text-xs text-muted-foreground">
                Status
              </label>
              <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
                <SelectTrigger>
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value=" ">All</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="disabled">Disabled</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-40">
              <label className="mb-1 block text-xs text-muted-foreground">
                Type
              </label>
              <Select value={typeFilter} onValueChange={(v) => { setTypeFilter(v); setPage(1); }}>
                <SelectTrigger>
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value=" ">All</SelectItem>
                  <SelectItem value="image">Image</SelectItem>
                  <SelectItem value="code">Code</SelectItem>
                  <SelectItem value="text">Text</SelectItem>
                  <SelectItem value="archive">Archive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-40">
              <label className="mb-1 block text-xs text-muted-foreground">
                Sort by
              </label>
              <Select value={sort} onValueChange={(v) => { if (v) setSort(v); }}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="createdAt">Date</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="size">Size</SelectItem>
                  <SelectItem value="downloads">Downloads</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setOrder(order === "desc" ? "asc" : "desc")}
              >
                <ArrowUpDown className="mr-2 h-4 w-4" />
                {order === "desc" ? "Desc" : "Asc"}
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Empty state */}
      {filtered.length === 0 && (
        <Card className="flex flex-col items-center justify-center py-16">
          <FileIcon className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-medium">No files found</h3>
          <p className="text-sm text-muted-foreground mt-1 mb-4">
            {hasFilters
              ? "Try changing your search or filter criteria."
              : "Upload your first file to get started."}
          </p>
          {!hasFilters && (
            <Button render={<Link href="/dashboard/upload" />}>
              Upload File
            </Button>
          )}
        </Card>
      )}

      {/* File table (desktop) */}
      {filtered.length > 0 && (
        <>
          <div className="hidden md:block rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Size</TableHead>
                  <TableHead className="text-right">Downloads</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginated.map((file) => {
                  const Icon = getFileTypeIcon(file.mimeType);
                  return (
                    <TableRow key={file.id} className="group">
                      <TableCell>
                        <Link
                          href={`/dashboard/files/${file.id}`}
                          className="flex items-center gap-3"
                        >
                          <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                          <span className="font-medium truncate max-w-[200px]">
                            {file.originalName}
                          </span>
                        </Link>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {file.extension}
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs">
                        {formatBytes(file.sizeBytes)}
                      </TableCell>
                      <TableCell className="text-right">
                        {file.downloads.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            file.status === "active" ? "default" : "secondary"
                          }
                          className={statusColors[file.status]}
                        >
                          {file.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-xs">
                        {formatDate(file.createdAt)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" render={<Link href={`/dashboard/files/${file.id}`} />}>
                            Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {/* Mobile file cards */}
          <div className="space-y-2 md:hidden">
            {paginated.map((file) => (
              <FileCard
                key={file.id}
                file={file as any}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages} ({filtered.length} total)
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage <= 1}
                onClick={() => setPage(currentPage - 1)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage >= totalPages}
                onClick={() => setPage(currentPage + 1)}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
