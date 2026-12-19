import type { Metadata } from 'next';
import { Inter, Syne, Space_Grotesk, Sacramento } from 'next/font/google';
import './globals.css';
import { CustomCursor } from './components/ui/CustomCursor';
import { ThemeProvider } from './components/ui/ThemeProvider';
import { AtmosphericBackground } from './components/ui/AtmosphericBackground';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const syne = Syne({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-syne', display: 'swap' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-space', display: 'swap' });
const signature = Sacramento({ subsets: ['latin'], weight: ['400'], variable: '--font-signature', display: 'swap' });

export const metadata: Metadata = {
  title: 'Aditya S Sooraj | Software Engineer & Visual Storyteller',
  description: 'Interactive portfolio of Aditya S Sooraj — Software Engineer, Blockchain Builder, Photographer, and Cinematographer.',
};

const themeInitScript = `
(function() {
  try {
    var key = 'asooraj-theme';
    var stored = localStorage.getItem(key);
    var prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    var theme = (stored === 'light' || stored === 'dark') ? stored : (prefersLight ? 'light' : 'dark');
    var root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme === 'light');
    root.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${inter.variable} ${syne.variable} ${spaceGrotesk.variable} ${signature.variable} font-sans antialiased relative min-h-screen`}
      >
        <ThemeProvider>
          <AtmosphericBackground />
          <CustomCursor />
          <div className="relative z-10">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
