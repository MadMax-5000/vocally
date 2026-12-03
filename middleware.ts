import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { defaultLocale } from './i18n/config';
import { getRequestLocale } from "./lib/i18n/request-locale";

const handleI18nRouting = createMiddleware(routing);

const isLocalizedDashboardRoute = createRouteMatcher(["/(fr|en|ar)/dashboard(.*)"]);
const isOnboardingRoute = createRouteMatcher(["/(fr|en|ar)/onboarding", "/onboarding"]);
const isWebhookRoute = createRouteMatcher(["/api/webhooks(.*)", "/api/cron(.*)"]);
const isApiRoute = createRouteMatcher(["/api(.*)"]);
const isPublicEmbedRoute = createRouteMatcher(["/help(.*)", "/widget(.*)"]);
const isLocalizedEmbedRoute = createRouteMatcher([
  "/(fr|en|ar)/help(.*)",
  "/(fr|en|ar)/widget(.*)",
]);

const isI18nRoute = createRouteMatcher([
  '/',
  '/(fr|en|ar)(.*)',
  '/pricing',
  '/privacy',
  '/terms',
  '/cookies',
  '/legal',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/onboarding'
]);

export default clerkMiddleware(async (auth, req) => {
  // One host only: www.* is a duplicate of the apex and splits link equity.
  // Build the target as a string; NextURL's host/protocol setters are read-only.
  const host = req.headers.get("host") ?? "";
  if (host.startsWith("www.")) {
    const { pathname, search } = req.nextUrl;
    return NextResponse.redirect(`https://${host.slice(4)}${pathname}${search}`, 301);
  }

  if (isWebhookRoute(req) || isApiRoute(req)) return;

  const session = await auth();

  if (req.nextUrl.pathname === "/dashboard" || req.nextUrl.pathname.startsWith("/dashboard/")) {
    const locale = getRequestLocale(req.headers);
    const url = req.nextUrl.clone();
    url.pathname = `/${locale}${req.nextUrl.pathname}`;
    return Response.redirect(url, 308);
  }

  if (isLocalizedDashboardRoute(req)) {
    if (!session.userId) {
      return session.redirectToSignIn({ returnBackUrl: req.url });
    }
    if (!session.orgId) {
      const locale = req.nextUrl.pathname.split("/")[1] ?? defaultLocale;
      return Response.redirect(new URL(`/${locale}/onboarding`, req.url));
    }
    return handleI18nRouting(req);
  }

  if (isOnboardingRoute(req)) {
    if (!session.userId) {
      return session.redirectToSignIn({ returnBackUrl: req.url });
    }
    if (session.orgId) {
      const locale = req.nextUrl.pathname.split("/")[1] ?? getRequestLocale(req.headers);
      return Response.redirect(new URL(`/${locale}/dashboard`, req.url));
    }
    return handleI18nRouting(req);
  }

  if (isLocalizedEmbedRoute(req)) {
    const locale = req.nextUrl.pathname.split("/")[1];
    const url = req.nextUrl.clone();
    url.pathname = req.nextUrl.pathname.slice(`/${locale}`.length) || "/";
    return Response.redirect(url, 308);
  }

  if (isPublicEmbedRoute(req)) {
    return;
  }

  if (isI18nRoute(req)) {
    return handleI18nRouting(req);
  }

  // Catch-all: any bare URL without locale prefix → redirect to /{locale}/{path}
  const locale = getRequestLocale(req.headers);
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${req.nextUrl.pathname}`;
  return Response.redirect(url, 308);
});

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)", "/"]
};

