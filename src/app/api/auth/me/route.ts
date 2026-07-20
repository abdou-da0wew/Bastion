import { type NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getUserById } from "@/lib/db";
import { ERROR_CODES } from "@/lib/constants";
import type { ApiResponse } from "@/lib/types";

function ok<T>(data: T): NextResponse {
  return NextResponse.json({ success: true, data } satisfies ApiResponse<T>);
}

function err(code: string, message: string, status: number): NextResponse {
  return NextResponse.json(
    { success: false, error: { code, message } } satisfies ApiResponse,
    { status }
  );
}

export async function GET(_request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return err(ERROR_CODES.UNAUTHORIZED, "Not authenticated", 401);
    }

    const user = await getUserById(session.userId);
    if (!user) {
      return err(ERROR_CODES.UNAUTHORIZED, "User not found", 401);
    }

    return ok({ user });
  } catch (error) {
    console.error("Me error:", error);
    return err(ERROR_CODES.INTERNAL_ERROR, "An unexpected error occurred", 500);
  }
}
