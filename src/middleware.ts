import { NextResponse } from "next/server";

// Minimal middleware — only handles redirects, no auth checks.
// Auth is handled client-side via useSession() redirects.
export default function middleware() {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
