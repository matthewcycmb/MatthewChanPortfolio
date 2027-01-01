import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  variable: '--font-body',
  display: 'swap',
  weight: '100 900',
  declarations: [{ prop: 'size-adjust', value: '98%' }],
});

const description = 'I’m Matthew Chan, a 16-year-old student from Vancouver. I built Konvo, Coverlane and Hall of Hacks. Here’s what I learned along the way.';

export const metadata: Metadata = {
  title: 'Matthew Chan',
  description,
  openGraph: { title: 'Matthew Chan', description, type: 'website' },
};

const restoreTheme = `try {
  if (localStorage.getItem('matthew-theme') === 'light') document.documentElement.dataset.theme = 'light';
} catch {}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={inter.variable} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
    <body>{children}</body>
  </html>;
}
