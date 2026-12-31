import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Anatomy Physiology Final', description: 'A focused learning workspace for Anatomy, Physiology, and OSPE practice.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
