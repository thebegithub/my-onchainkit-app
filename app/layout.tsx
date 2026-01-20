// src/app/layout.tsx
import Script from 'next/script'; // Import Script
import '@coinbase/onchainkit/styles.css'; // Style wajib OnchainKit
import './globals.css';
import { Providers } from './providers'; // Pastikan provider wagmi ada

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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