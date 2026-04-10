import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import Logo from "@/components/Logo";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The Fork Tail | Freshwater Fish",
  description:
    "Premium freshwater fish specializing in Blue Eye Furcatas. Shop our live fish collection with safe, insured shipping.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.className} bg-slate-50 min-h-screen`}>
        <header className="bg-teal-800 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
              <Logo size={44} className="text-teal-300" />
              <div>
                <h1 className="text-2xl font-bold tracking-tight leading-tight">The Fork Tail</h1>
                <p className="text-teal-300 text-xs tracking-wide uppercase">Premium Freshwater Fish</p>
              </div>
            </Link>
            <nav className="flex items-center gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-teal-300 transition-colors">Shop</Link>
              <Link href="/about" className="hover:text-teal-300 transition-colors">About</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-16 border-t bg-teal-900 text-white">
          <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Logo size={36} className="text-teal-400" />
              <div>
                <p className="font-bold text-white">The Fork Tail</p>
                <p className="text-teal-400 text-xs">Premium Freshwater Fish</p>
              </div>
            </div>
            <nav className="flex gap-6 text-sm text-teal-300">
              <Link href="/" className="hover:text-white transition-colors">Shop</Link>
              <Link href="/about" className="hover:text-white transition-colors">About</Link>
            </nav>
            <p className="text-teal-500 text-sm">
              &copy; {new Date().getFullYear()} The Fork Tail. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
