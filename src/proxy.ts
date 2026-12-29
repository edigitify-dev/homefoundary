import { type NextRequest, NextResponse } from "next/server";

const comingSoonDomains = new Set(["homefoundaryy.in", "homefoundaryy.com"]);

export function proxy(request: NextRequest) {
  const mode = process.env.COMING_SOON_MODE;
  const hostname = request.headers.get("host")?.split(":")[0] ?? request.nextUrl.hostname;
  const domain = hostname.toLowerCase().replace(/^www\./, "");
  const localPreview = process.env.NODE_ENV === "development" && mode === "true";
  const comingSoon = mode !== "false" && (comingSoonDomains.has(domain) || localPreview);
  if (!comingSoon) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (pathname === "/coming-soon") return NextResponse.next();
  if (pathname === "/") return NextResponse.rewrite(new URL("/coming-soon", request.url));

  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: ["/((?!_next/static/|_next/image$|favicon\\.ico$|home-foundryy\\.svg$).*)"],
};
