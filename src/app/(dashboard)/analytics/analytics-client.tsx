"use client";

import { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  Globe,
  FileType,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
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
import { Badge } from "@/components/ui/badge";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

type TimeRange = "24h" | "7d" | "30d";

const timeRanges: { label: string; value: TimeRange }[] = [
  { label: "Last 24h", value: "24h" },
  { label: "Last 7 days", value: "7d" },
  { label: "Last 30 days", value: "30d" },
];

// Placeholder data
const requestsOverTime = [
  { date: "Jul 14", requests: 120 },
  { date: "Jul 15", requests: 245 },
  { date: "Jul 16", requests: 189 },
  { date: "Jul 17", requests: 312 },
  { date: "Jul 18", requests: 278 },
  { date: "Jul 19", requests: 402 },
  { date: "Jul 20", requests: 356 },
];

const topFiles = [
  { name: "styles.css", requests: 12500 },
  { name: "bundle.js", requests: 8900 },
  { name: "hero-banner.webp", requests: 5600 },
  { name: "logo.svg", requests: 4200 },
  { name: "data.json", requests: 3100 },
];

const fileTypeDistribution = [
  { name: "Images", value: 45 },
  { name: "Code", value: 30 },
  { name: "Styles", value: 15 },
  { name: "Other", value: 10 },
];

const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#a855f7"];

const topCountries = [
  { country: "United States", requests: 45230, percentage: 38 },
  { country: "Germany", requests: 12300, percentage: 12 },
  { country: "United Kingdom", requests: 9800, percentage: 9 },
  { country: "France", requests: 7600, percentage: 7 },
  { country: "Japan", requests: 5400, percentage: 5 },
];

const topReferrers = [
  { referer: "example.com", requests: 28000 },
  { referer: "app.example.com", requests: 15000 },
  { referer: "blog.example.com", requests: 8200 },
  { referer: "Direct / Unknown", requests: 5400 },
];

export function AnalyticsClient() {
  const [range, setRange] = useState<TimeRange>("7d");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Track your CDN usage and performance.
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg border p-1">
          {timeRanges.map((r) => (
            <Button
              key={r.value}
              variant={range === r.value ? "default" : "ghost"}
              size="sm"
              onClick={() => setRange(r.value)}
            >
              {r.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Requests", value: "89,432", icon: BarChart3 },
          { label: "Bandwidth", value: "2.4 GB", icon: TrendingUp },
          { label: "Avg Response", value: "34ms", icon: Calendar },
          { label: "Active Files", value: "23", icon: FileType },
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

      {/* Charts grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Line chart: requests over time */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Requests Over Time</CardTitle>
            <CardDescription>
              Number of CDN requests per day
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={requestsOverTime}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis
                    dataKey="date"
                    className="text-xs text-muted-foreground"
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    className="text-xs text-muted-foreground"
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="requests"
                    stroke="#22c55e"
                    strokeWidth={2}
                    dot={{ r: 4, fill: "#22c55e" }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Bar chart: top files */}
        <Card>
          <CardHeader>
            <CardTitle>Top Files</CardTitle>
            <CardDescription>Most requested files</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topFiles} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis type="number" className="text-xs text-muted-foreground" tickLine={false} axisLine={false} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={100}
                    className="text-xs text-muted-foreground"
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="requests" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Pie chart: file types */}
        <Card>
          <CardHeader>
            <CardTitle>File Types</CardTitle>
            <CardDescription>Distribution by file type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={fileTypeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ name, percent }: { name?: string; percent?: number }) =>
                      `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`
                    }
                    labelLine={false}
                  >
                    {fileTypeDistribution.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data tables */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top countries */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Requests by Country
            </CardTitle>
            <CardDescription>Top 5 requesting countries</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Country</TableHead>
                  <TableHead className="text-right">Requests</TableHead>
                  <TableHead className="text-right">%</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topCountries.map((c) => (
                  <TableRow key={c.country}>
                    <TableCell className="font-medium">{c.country}</TableCell>
                    <TableCell className="text-right font-mono text-xs">
                      {c.requests.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">{c.percentage}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Top referrers */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Requests by Referer
            </CardTitle>
            <CardDescription>Top referring domains</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Referer</TableHead>
                  <TableHead className="text-right">Requests</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topReferrers.map((r) => (
                  <TableRow key={r.referer}>
                    <TableCell className="font-medium font-mono text-xs">
                      {r.referer}
                    </TableCell>
                    <TableCell className="text-right font-mono text-xs">
                      {r.requests.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
