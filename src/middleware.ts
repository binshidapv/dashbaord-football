import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(_request: NextRequest) {
  // Backend not running — bypass auth check so UI can be browsed freely
  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/auth/:path*"],
}
