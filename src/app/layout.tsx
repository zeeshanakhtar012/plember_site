import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'RuhrPottFix – Klempner Notdienst & Rohrreinigung 24/7',
    template: '%s – RuhrPottFix',
  },
  description: 'RuhrPottFix Klempner Notdienst 24/7 in 20 deutschen Städten. Rohrreinigung, Abflussverstopfung, Rohrbruch & Wasserschaden. Schnell vor Ort. Faire Preise.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    siteName: 'RuhrPottFix',
    title: 'RuhrPottFix – Klempner Notdienst & Rohrreinigung 24/7',
    description: 'RuhrPottFix Klempner Notdienst 24/7. Rohrreinigung, Abflussverstopfung, Rohrbruch & Wasserschaden.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
