import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import RegisterSW from "@/components/RegisterSW";
import NavBar from "@/components/NavBar";
import InAppBrowserGuard from "@/components/InAppBrowserGuard";
import AutoLogout from "@/components/AutoLogout";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kmaster.xyz"),
  title: "Field-Master | 현장조사 실태관리 솔루션",
  description: "Field-Master는 스마트 현장조사, 실태확인, 점검 이력 관리와 실시간 보고서 작성을 지원하는 통합 현장 업무지원 솔루션입니다.",
  alternates: {
    canonical: "https://www.kmaster.xyz/",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/icon-192.png",
  },
  openGraph: {
    title: "Field-Master | 현장조사 실태관리 솔루션",
    description: "Field-Master는 스마트 현장조사, 실태확인, 점검 이력 관리와 실시간 보고서 작성을 지원하는 통합 현장 업무지원 솔루션입니다.",
    url: "https://www.kmaster.xyz/",
    siteName: "Field-Master",
    images: [
      {
        url: "/opengraph-image.png?v=4",
        width: 1200,
        height: 630,
        alt: "Field-Master OG Image",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Field-Master | 현장조사 실태관리 솔루션",
    description: "Field-Master는 스마트 현장조사, 실태확인, 점검 이력 관리와 실시간 보고서 작성을 지원하는 통합 현장 업무지원 솔루션입니다.",
    images: ["/opengraph-image.png?v=4"],
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#ffffff",
};

import LayoutWrapper from "@/components/LayoutWrapper";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Field-Master | 현장조사 실태관리 솔루션",
              url: "https://www.kmaster.xyz/",
              description:
                "Field-Master는 스마트 현장조사, 실태확인, 점검 이력 관리와 실시간 보고서 작성을 지원하는 통합 현장 업무지원 솔루션입니다.",
              applicationCategory: "Security",
              operatingSystem: "Web",
              image: "https://www.kmaster.xyz/opengraph-image.png?v=4",
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <InAppBrowserGuard />
        <RegisterSW />
        <AutoLogout />
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}
