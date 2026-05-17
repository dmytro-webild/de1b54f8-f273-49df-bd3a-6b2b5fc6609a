import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Mulish } from "next/font/google";



export const metadata: Metadata = {
  title: 'القيادة الذهبية لتأجير السيارات في عمّان',
  description: 'أفضل وجهة لتأجير السيارات الفاخرة في عمّان. أسطول متنوع، خدمات سريعة، وأسعار منافسة.',
  keywords: ["تأجير سيارات عمّان, سيارات فاخرة, القيادة الذهبية, تأجير سيارات الأردن"],
  openGraph: {
    "title": "القيادة الذهبية لتأجير السيارات",
    "description": "تجربة استئجار سيارات فاخرة وسريعة في قلب عمّان.",
    "siteName": "القيادة الذهبية"
  },
};

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${mulish.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
