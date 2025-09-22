import Link from "next/link";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {/* Navbar */}
        <header className="bg-blue-600 text-white p-4">
          <nav className="flex justify-between max-w-5xl mx-auto">
            <h1 className="text-xl font-bold">ShopEasy</h1>
            <div className="space-x-6">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <Link href="/about" className="hover:underline">
                About
              </Link>
              <Link href="/contact" className="hover:underline">
                Contact
              </Link>
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-grow max-w-5xl mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-100 text-center p-4 text-sm text-gray-600">
          © {new Date().getFullYear()} ShopEasy. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
