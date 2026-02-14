import Link from "next/link";
import "./globals.css";
import type { ReactNode } from "react";

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">

        {/* Navbar */}
        <nav className="flex justify-between items-center p-6 bg-zinc-900">
          <Link href="/" className="text-xl font-bold">
            Travel India 🇮🇳
          </Link>
          <Link href="/destinations">
            Destinations
          </Link>
        </nav>

        <main className="min-h-screen px-6 py-10">
          {children}
        </main>

        {/* Footer */}
        <footer className="text-center p-6 text-gray-500 bg-zinc-900">
          © 2026 Travel India. All rights reserved.
        </footer>

      </body>
    </html>
  );
}
