import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata } from "next";
import "./globals.css";
import Navbar from '@/components/navbar/navbar';
import Footer from '@/components/footer/footer';
import ChatwootWidget from '../components/others/chatwoot-chat';
import { ThemeProvider } from '@/components/theme-provider';
import DownloadAppFab from '@/components/download_app_fav';

export const metadata: Metadata = {
  metadataBase: new URL('https://optionxi.com'),
  title: 'OptionXi Website',
  description: 'OptionXi is the future of virtual trading, with live scanners and price alerts, also integration live algo trading with past portfolio',
  icons: {
    icon: '/favicon.ico',
    apple: [
      '/metadata/apple-touch-icon-57x57.png',
      '/metadata/apple-touch-icon-72x72.png',
      '/metadata/apple-touch-icon-76x76.png',
      '/metadata/apple-touch-icon-114x114.png',
      '/metadata/apple-touch-icon-120x120.png',
      '/metadata/apple-touch-icon-144x144.png',
      '/metadata/apple-touch-icon-152x152.png',
      '/metadata/apple-touch-icon-180x180.png',
    ],
  },
  openGraph: {
    type: 'website',
    url: 'https://optionxi.com',
    siteName: 'OptionXi',
    title: 'OptionXi',
    description: 'The future of virtual trading, screeners, alerts, heatmaps, AI stock summary',
    images: [
      {
        url: '/metadata/opengraph-image.jpg',
        width: 1200,
        height: 630,
        alt: 'OptionXi Open Graph Image',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: 'https://optionxi.com',
    title: 'OptionXi',
    creator: 'Jibin Victor John',
    description: 'The future of virtual trading, with live screeners and price alerts',
    images: [
      {
        url: '/metadata/twitter-image.jpg',
        width: 1200,
        height: 628,
        alt: 'OptionXi Twitter Card Image',
      },
    ],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* <head>
        <link rel="preconnect" href="https://challenges.cloudflare.com" />
      </head> */}
      <body className="flex flex-col min-h-screen bg-background text-foreground transition-colors">
        {/* <ThemeProvider attribute="class" defaultTheme="system" enableSystem> */}
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <Navbar/>
          <main className="relative flex-grow top-10">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
        <SpeedInsights />
        {/* <ChatwootWidget/> */}
        <DownloadAppFab />

      </body>
    </html>
  );
}