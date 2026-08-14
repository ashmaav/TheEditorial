import Link from "next/link";
import { PenTool } from "lucide-react";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <PenTool className="text-terracotta" />
            <span className="font-serif font-bold text-xl tracking-tight text-charcoal">The Editorial</span>
          </Link>
          <nav className="flex gap-6">
            <Link href="/" className="text-sm font-medium text-neutral-600 hover:text-charcoal transition-colors">Home</Link>
            <Link href="/#about" className="text-sm font-medium text-neutral-600 hover:text-charcoal transition-colors">About</Link>
            <Link href="/admin/login" className="text-sm font-medium text-neutral-400 hover:text-charcoal transition-colors">Admin</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
