import type { Metadata } from "next";
import { Geist } from "next/font/google";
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
          <div className="max-w-6xl mx-auto px-4 py-4">
            <h1 className="text-2xl font-bold tracking-tight">The Fork Tail</h1>
            <p className="text-teal-300 text-sm">Premium Freshwater Fish</p>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        <footer className="mt-16 border-t bg-white">
          <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} The Fork Tail. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
