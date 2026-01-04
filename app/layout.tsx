import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Chic Boutique | Moda femenina',
  description: 'Moda exclusiva para mujeres que marcan tendencia',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased bg-gradient-to-br from-pink-50 to-purple-50">
        {children}
      </body>
    </html>
  );
}
