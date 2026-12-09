import "server-only";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function requireAdminSession() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: "Não autorizado. Faça login como administrador." },
        { status: 401 }
      ),
    };
  }
  return { session, errorResponse: null };
}
