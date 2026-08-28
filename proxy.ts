import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

const canonicalHost = "the.viper.foundation"
const aliases = new Set(["viper.foundation", "www.viper.foundation"])

export function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0] ?? ""

  if (aliases.has(host)) {
    const url = request.nextUrl.clone()
    url.protocol = "https:"
    url.host = canonicalHost
    url.port = ""
    return NextResponse.redirect(url, 308)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
}
