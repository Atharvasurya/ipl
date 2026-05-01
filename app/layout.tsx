import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import LiveTicker from "@/components/layout/LiveTicker";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "IPL 2026 | Official AI Analytics & Live Prediction Portal",
  description: "Experience IPL 2026 with real-time AI win predictions, deep analytics, player impact scores, and live match simulation.",
  keywords: "IPL 2026, cricket analytics, live score, win prediction, AI cricket, Tata IPL",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0"/>
      </head>
      <body>
        <Providers>
          <div style={{ position: 'relative', minHeight: '100vh', background: 'var(--bg-primary)' }}>
            {/* Ambient Background Pattern */}
            <div style={{
              position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
              background: 'radial-gradient(circle at 50% -20%, rgba(26, 47, 88, 0.4) 0%, transparent 60%)',
              opacity: 0.5
            }} />
            
            <Navbar />
            <LiveTicker />
            
            <main style={{ position: 'relative', zIndex: 1 }}>
              {children}
            </main>

            {/* Footer space */}
            <footer style={{
              padding: '4rem 1.5rem',
              borderTop: '1px solid rgba(255,255,255,0.05)',
              background: 'var(--bg-secondary)',
              textAlign: 'center',
              zIndex: 1,
              position: 'relative'
            }}>
               <div style={{ opacity: 0.3, fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  TATA IPL 2026 OFFICIAL ANALYTICS PARTNER • AI POWERED
               </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
