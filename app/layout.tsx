import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SmartHire AI · Candidate Ranking System',
  description:
    'AI-powered candidate ranking for the Redrob Hackathon. Semantic matching against any job description with explainable scores, skill-gap analysis and live graphs.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap"
          rel="stylesheet"
        />
        {children}
      </body>
    </html>
  );
}
