"use client";

import { useState, useMemo } from "react";
import {
  ScrollText,
  Search,
  Filter,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Clock,
  RefreshCw,
} from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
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

interface LogEntry {
  id: string;
  traceId: string;
  timestamp: string;
  action: string;
  actorEmail: string;
  actorIp: string;
  fileId?: string;
  success: boolean;
  durationMs: number;
  errorCode?: string;
  metadata?: Record<string, unknown>;
}

const placeholderLogs: LogEntry[] = Array.from({ length: 25 }, (_, i) => ({
  id: `log-${i + 1}`,
  traceId: `trace_${Math.random().toString(36).slice(2, 10)}`,
  timestamp: new Date(
    Date.now() - i * 3600000 - Math.random() * 3600000
  ).toISOString(),
  action: [
    "file.upload",
    "file.access",
    "file.delete",
    "file.update",
    "config.update",
    "user.login",
    "api_key.create",
  ][Math.floor(Math.random() * 7)],
  actorEmail: "abdou@bastion.cdn",
  actorIp: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
  fileId: i % 3 === 0 ? `file-${Math.floor(Math.random() * 20) + 1}` : undefined,
  success: Math.random() > 0.15,
  durationMs: Math.floor(Math.random() * 500) + 5,
  errorCode: Math.random() > 0.85 ? "RATE_LIMITED" : undefined,
}));

const PAGE_SIZE = 10;
const actionOptions = [
  { value: "", label: "All Actions" },
  { value: "file.upload", label: "Upload" },
  { value: "file.access", label: "Access" },
  { value: "file.delete", label: "Delete" },
  { value: "file.update", label: "Update" },
  { value: "config.update", label: "Config Update" },
  { value: "user.login", label: "Login" },
];

export function LogsClient() {
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [liveIndicator, setLiveIndicator] = useState(true);

  const filtered = useMemo(() => {
    let result = [...placeholderLogs];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (l) =>
          l.actorEmail.toLowerCase().includes(q) ||
          l.actorIp.includes(q) ||
          l.traceId.includes(q) ||
          (l.fileId && l.fileId.toLowerCase().includes(q))
      );
    }
    if (actionFilter) result = result.filter((l) => l.action === actionFilter);
    if (statusFilter === "success") result = result.filter((l) => l.success);
    else if (statusFilter === "fail") result = result.filter((l) => !l.success);

    result.sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    return result;
  }, [search, actionFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Audit Logs</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Track every action taken in the system.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                liveIndicator ? "bg-emerald-500 animate-pulse" : "bg-muted"
              )}
            />
            {liveIndicator ? "Live" : "Paused"}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLiveIndicator(!liveIndicator)}
          >
            <RefreshCw className={cn("h-4 w-4", liveIndicator && "animate-spin")} />
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search actor, IP, trace, file..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="pl-9"
              />
            </div>
            <Select
              value={actionFilter}
              onValueChange={(v) => {
                setActionFilter(v);
                setPage(1);
              }}
            >
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Action" />
              </SelectTrigger>
              <SelectContent>
                {actionOptions.map((o) => (
                  <SelectItem key={o.value} value={o.value}>
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={statusFilter}
              onValueChange={(v) => {
                setStatusFilter(v);
                setPage(1);
              }}
            >
              <SelectTrigger className="w-36">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value=" ">All</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="fail">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Logs table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8"></TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Actor</TableHead>
                <TableHead>IP</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Duration</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="py-16 text-center">
                    <ScrollText className="mx-auto h-8 w-8 text-muted-foreground/50 mb-2" />
                    <p className="text-sm text-muted-foreground">
                      No log entries match your filters.
                    </p>
                  </TableCell>
                </TableRow>
              )}
              {paginated.map((log) => (
                <>
                  <TableRow
                    key={log.id}
                    className="cursor-pointer group"
                    onClick={() =>
                      setExpanded(expanded === log.id ? null : log.id)
                    }
                  >
                    <TableCell>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        {expanded === log.id ? (
                          <ChevronDown className="h-3 w-3" />
                        ) : (
                          <ChevronRight className="h-3 w-3" />
                        )}
                      </Button>
                    </TableCell>
                    <TableCell className="text-xs font-mono whitespace-nowrap">
                      {formatDate(log.timestamp)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-mono text-xs">
                        {log.action}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{log.actorEmail}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {log.actorIp}
                    </TableCell>
                    <TableCell>
                      {log.success ? (
                        <Badge className="bg-emerald-500/10 text-emerald-500">
                          Success
                        </Badge>
                      ) : (
                        <Badge variant="destructive">Failed</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right font-mono text-xs">
                      {log.durationMs}ms
                    </TableCell>
                  </TableRow>
                  {expanded === log.id && (
                    <TableRow key={`${log.id}-detail`}>
                      <TableCell colSpan={7} className="bg-muted/30 p-4">
                        <div className="grid gap-3 text-sm sm:grid-cols-2">
                          <div>
                            <span className="text-muted-foreground text-xs">
                              Trace ID
                            </span>
                            <p className="font-mono text-xs">{log.traceId}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground text-xs">
                              File ID
                            </span>
                            <p className="font-mono text-xs">
                              {log.fileId || "N/A"}
                            </p>
                          </div>
                          {log.errorCode && (
                            <div>
                              <span className="text-muted-foreground text-xs">
                                Error
                              </span>
                              <Badge variant="destructive" className="mt-1">
                                {log.errorCode}
                              </Badge>
                            </div>
                          )}
                          {log.metadata && (
                            <div>
                              <span className="text-muted-foreground text-xs">
                                Metadata
                              </span>
                              <pre className="mt-1 rounded bg-background p-2 text-xs font-mono overflow-auto max-h-32">
                                {JSON.stringify(log.metadata, null, 2)}
                              </pre>
                            </div>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Page {currentPage} of {totalPages} ({filtered.length} entries)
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
            <ChevronRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
