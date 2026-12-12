import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { clerkLocalizationForLocale } from "@/lib/clerk/localization";
import { BRAND_NAME } from "@/lib/constants/brand";
import { getLocale } from "next-intl/server";
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_METADATA_BASE,
} from "@/lib/seo/metadata";

import "./globals.css";
import "streamdown/styles.css";
import { fontVariables } from "./fonts";

export const metadata: Metadata = {
  metadataBase: SITE_METADATA_BASE,
  title: BRAND_NAME,
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    other: {
      "facebook-domain-verification": "qmpiaomgr6t1kzar7bomnz1kkve7yr",
    },
  },
  icons: {
    icon: [{ url: "/images/favicon.ico", sizes: "any" }],
    apple: [{ url: "/images/logo-primary-color.png" }],
  },
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: BRAND_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE_PATH],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} className={`${fontVariables} antialiased`}>
      <body className="font-sans bg-canvas text-ink text-pretty">
        <ClerkProvider
          localization={clerkLocalizationForLocale(locale)}
          signInFallbackRedirectUrl={`/${locale}/dashboard`}
          signUpFallbackRedirectUrl={`/${locale}/onboarding`}
        >
          {children}
        </ClerkProvider>
        <Toaster
          position="top-right"
          richColors
          closeButton
          toastOptions={{
            style: {
              borderRadius: "16px",
              fontFamily: "var(--font-inter)",
              fontSize: "14px",
            },
          }}
        />
        <GoogleAnalytics />
      </body>
    </html>
  );
}

