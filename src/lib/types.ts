export type Role = "user" | "admin";

export type FileStatus = "active" | "disabled" | "pending";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  apiKey: string;
  createdAt: string;
  updatedAt: string;
  quota: {
    maxFiles: number;
    maxStorageBytes: number;
    maxRequestsPerDay: number;
  };
}

export interface Session {
  userId: string;
  email: string;
  name: string;
  role: Role;
}

export interface FileRecord {
  id: string;
  userId: string;
  name: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  hash: string;
  extension: string;
  url: string;
  status: FileStatus;
  createdAt: string;
  updatedAt: string;
  downloads: number;
  config: CDNConfig;
}

export interface CDNConfig {
  allowedDomains: string[];
  blockedDomains: string[];
  allowedUserAgents: string[];
  blockedUserAgents: string[];
  allowedIPs: string[];
  blockedIPs: string[];
  maxRequestsPerDay: number;
  maxRequestsPerHour: number;
  maxRequestsPerMinute: number;
  requireAuth: boolean;
  requireApiKey: boolean;
  refererCheck: boolean;
  corsEnabled: boolean;
  cacheTTL: number;
  hotlinkProtection: boolean;
}

export interface AccessRule {
  id: string;
  fileId: string;
  type: "allow" | "block" | "rate_limit";
  field: "domain" | "user_agent" | "ip" | "country" | "method";
  value: string;
  priority: number;
}

export interface AuditLog {
  id: string;
  traceId: string;
  timestamp: string;
  action: string;
  actorId: string;
  actorEmail: string;
  actorIp: string;
  fileId?: string;
  metadata?: Record<string, unknown>;
  success: boolean;
  errorCode?: string;
  durationMs: number;
}

export interface AnalyticsEvent {
  id: string;
  fileId: string;
  timestamp: string;
  ip: string;
  userAgent: string;
  referer: string;
  country?: string;
  duration: number;
  status: number;
  bytes: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}
