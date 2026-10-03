import { NextRequest, NextResponse } from "next/server"

function clearLegacySignupCookie(request: NextRequest, response: NextResponse) {
  if (request.cookies.has("_medusa_pending_customer")) {
    response.cookies.delete("_medusa_pending_customer")
  }
  return response
}

/**
 * Middleware to route and handle region selection (/pk).
 */
export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.includes(".")) {
    return clearLegacySignupCookie(request, NextResponse.next())
  }

  const cacheIdCookie = request.cookies.get("_medusa_cache_id")
  const cacheId = cacheIdCookie?.value || crypto.randomUUID()

  const firstPathSegment = request.nextUrl.pathname.split("/")[1]?.toLowerCase()

  // If URL starts with non-pk region (e.g. /de, /dk), redirect to /pk
  if (firstPathSegment && firstPathSegment.length === 2 && firstPathSegment !== "pk") {
    const restPath = request.nextUrl.pathname.substring(3)
    const queryString = request.nextUrl.search || ""
    return clearLegacySignupCookie(request, NextResponse.redirect(
      `${request.nextUrl.origin}/pk${restPath}${queryString}`,
      307
    ))
  }

  if (firstPathSegment === "pk") {
    if (!cacheIdCookie) {
      const response = NextResponse.next()
      response.cookies.set("_medusa_cache_id", cacheId, {
        maxAge: 60 * 60 * 24,
      })
      return clearLegacySignupCookie(request, response)
    }
    return clearLegacySignupCookie(request, NextResponse.next())
  }

  // If root URL / hit, internally rewrite to /pk so browser URL stays at /
  if (request.nextUrl.pathname === "/") {
    const rewriteUrl = new URL(`/pk${request.nextUrl.search || ""}`, request.url)
    const response = NextResponse.rewrite(rewriteUrl)
    if (!cacheIdCookie) {
      response.cookies.set("_medusa_cache_id", cacheId, {
        maxAge: 60 * 60 * 24,
      })
    }
    return clearLegacySignupCookie(request, response)
  }

  // If other paths hit without region prefix, redirect to /pk
  const redirectPath = request.nextUrl.pathname
  const queryString = request.nextUrl.search || ""
  const redirectUrl = `${request.nextUrl.origin}/pk${redirectPath}${queryString}`

  return clearLegacySignupCookie(request, NextResponse.redirect(redirectUrl, 307))
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|images|assets|png|svg|jpg|jpeg|gif|webp).*)",
  ],
}
