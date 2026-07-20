import { type NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getUserById, updateUser, deleteUser, createAuditLog } from "@/lib/db";
import { deleteFile as deleteFromStorage } from "@/lib/storage";
import { getFilesByUser } from "@/lib/db";
import { createTraceId } from "@/lib/audit";
import { ERROR_CODES, AUDIT_ACTIONS, ROLES } from "@/lib/constants";
import type { ApiResponse, Role } from "@/lib/types";

function ok<T>(data: T): NextResponse {
  return NextResponse.json({ success: true, data } satisfies ApiResponse<T>);
}

function err(code: string, message: string, status: number): NextResponse {
  return NextResponse.json(
    { success: false, error: { code, message } } satisfies ApiResponse,
    { status }
  );
}

async function requireAdmin(session: { userId: string; role: string; email: string } | null): Promise<NextResponse | null> {
  if (!session) {
    return err(ERROR_CODES.UNAUTHORIZED, "Authentication required", 401);
  }
  if (session.role !== ROLES.ADMIN) {
    return err(ERROR_CODES.FORBIDDEN, "Admin access required", 403);
  }
  return null;
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const traceId = createTraceId();
  const start = performance.now();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || request.headers.get("x-real-ip")
    || "unknown";

  try {
    const session = await getSession();
    const adminErr = await requireAdmin(session);
    if (adminErr) return adminErr;

    const { id } = await params;
    const user = await getUserById(id);
    if (!user) {
      return err(ERROR_CODES.FILE_NOT_FOUND, "User not found", 404);
    }

    if (id === session!.userId) {
      return err(ERROR_CODES.VALIDATION_ERROR, "Cannot modify your own account via this endpoint", 400);
    }

    const body = await request.json() as Record<string, unknown>;
    const updates: Record<string, unknown> = {};

    if (body.role === ROLES.USER || body.role === ROLES.ADMIN) {
      updates.role = body.role as Role;
    }

    if (typeof body.active === "boolean") {
      updates.active = body.active;
    }

    if (Object.keys(updates).length === 0) {
      return err(ERROR_CODES.VALIDATION_ERROR, "No valid fields to update. Valid fields: role, active", 400);
    }

    const updated = await updateUser(id, updates as any);
    if (!updated) {
      return err(ERROR_CODES.FILE_NOT_FOUND, "User not found", 404);
    }

    const duration = Math.round(performance.now() - start);

    await createAuditLog({
      traceId,
      action: AUDIT_ACTIONS.ADMIN_ACTION,
      actorId: session!.userId,
      actorEmail: session!.email,
      actorIp: ip,
      metadata: {
        adminAction: "update_user",
        targetUserId: id,
        targetEmail: user.email,
        updates: Object.keys(updates),
      },
      success: true,
      durationMs: duration,
    });

    return ok({ user: updated });
  } catch (error) {
    const duration = Math.round(performance.now() - start);
    console.error("Admin update user error [traceId=%s]:", traceId, error);

    await createAuditLog({
      traceId,
      action: AUDIT_ACTIONS.ADMIN_ACTION,
      actorId: "unknown",
      actorEmail: "unknown",
      actorIp: ip,
      metadata: { adminAction: "update_user", error: "internal_error" },
      success: false,
      errorCode: ERROR_CODES.INTERNAL_ERROR,
      durationMs: duration,
    }).catch(() => {});

    return err(ERROR_CODES.INTERNAL_ERROR, "An unexpected error occurred", 500);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const traceId = createTraceId();
  const start = performance.now();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || request.headers.get("x-real-ip")
    || "unknown";

  try {
    const session = await getSession();
    const adminErr = await requireAdmin(session);
    if (adminErr) return adminErr;

    const { id } = await params;
    const user = await getUserById(id);
    if (!user) {
      return err(ERROR_CODES.FILE_NOT_FOUND, "User not found", 404);
    }

    if (id === session!.userId) {
      return err(ERROR_CODES.VALIDATION_ERROR, "Cannot delete your own account", 400);
    }

    // Delete all user files from storage
    const { data: userFiles } = await getFilesByUser(id, { pageSize: 1000 });
    let filesDeleted = 0;
    let storageDeleted = 0;

    for (const file of userFiles) {
      const sd = await deleteFromStorage(file.id, file.extension);
      if (sd) storageDeleted++;
      filesDeleted++;
    }

    // Delete user and their file records from DB
    await deleteUser(id);

    const duration = Math.round(performance.now() - start);

    await createAuditLog({
      traceId,
      action: AUDIT_ACTIONS.ADMIN_ACTION,
      actorId: session!.userId,
      actorEmail: session!.email,
      actorIp: ip,
      metadata: {
        adminAction: "delete_user",
        targetUserId: id,
        targetEmail: user.email,
        filesDeleted,
        storageDeleted,
      },
      success: true,
      durationMs: duration,
    });

    return ok({
      deleted: true,
      userEmail: user.email,
      filesDeleted,
    });
  } catch (error) {
    const duration = Math.round(performance.now() - start);
    console.error("Admin delete user error [traceId=%s]:", traceId, error);

    await createAuditLog({
      traceId,
      action: AUDIT_ACTIONS.ADMIN_ACTION,
      actorId: "unknown",
      actorEmail: "unknown",
      actorIp: ip,
      metadata: { adminAction: "delete_user", error: "internal_error" },
      success: false,
      errorCode: ERROR_CODES.INTERNAL_ERROR,
      durationMs: duration,
    }).catch(() => {});

    return err(ERROR_CODES.INTERNAL_ERROR, "An unexpected error occurred", 500);
  }
}
