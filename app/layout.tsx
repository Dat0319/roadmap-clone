import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/contexts/language-context';
import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import type React from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Developer Roadmaps - roadmap-demo.vercel.app',
  description: 'Community driven roadmaps, articles and guides for developers',
  generator: 'demo roadmap',
};

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute='class'
          defaultTheme='dark'
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
