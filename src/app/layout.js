import { Syne, DM_Sans } from 'next/font/google';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata = {
  title: 'Snega K | AI/ML Engineer & Full-Stack Developer',
  description:
    'Portfolio of Snega K — Engineering student specializing in Artificial Intelligence and Machine Learning with strong foundations in full-stack development. Building scalable applications and intelligent systems.',
  keywords: [
    'Snega K',
    'AI Engineer',
    'Machine Learning',
    'Full Stack Developer',
    'Portfolio',
    'React',
    'Next.js',
    'Python',
    'TensorFlow',
  ],
  authors: [{ name: 'Snega K' }],
  openGraph: {
    title: 'Snega K | AI/ML Engineer & Full-Stack Developer',
    description:
      'Engineering student specializing in AI/ML with strong full-stack development skills.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
