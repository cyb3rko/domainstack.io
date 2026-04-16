import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { toRegistrableDomain } from "@/lib/normalize-domain";

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname.length <= 1) {
    const query = searchParams.get("q");
    if (query) {
      const registrable = toRegistrableDomain(query);
      if (registrable) {
        const url = request.nextUrl.clone();
        url.pathname = `/${registrable}`;
        url.search = "";
        url.hash = "";
        return NextResponse.redirect(url);
      }
    }

    return NextResponse.next();
  }

  const rawInput = pathname.slice(1);
  let decodedInput = rawInput;

  try {
    decodedInput = decodeURIComponent(rawInput);
  } catch {
    // ignore decoding failures
  }

  const registrable = toRegistrableDomain(decodedInput);
  if (!registrable) {
    return NextResponse.next();
  }

  if (decodedInput !== registrable) {
    const url = request.nextUrl.clone();
    url.pathname = `/${registrable}`;
    url.search = "";
    url.hash = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api/|_next/|_vercel/|_proxy/|\\.well-known/|(?:favicon.ico|icon.svg|apple-icon.png|robots.txt|manifest.webmanifest|opensearch.xml)(?:[?#]|$)).*)",
  ],
};
