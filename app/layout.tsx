import Script from 'next/script';
import '@coinbase/onchainkit/styles.css';
import './globals.css';
import { Providers } from './providers';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) { // <--- BAGIAN INI YANG TADI HILANG
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Script Telegram WebApp */}
        <Script
          src="https://telegram.org/js/telegram-web-app.js"
          strategy="beforeInteractive"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}