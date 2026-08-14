import Link from 'next/link';
import { LayoutDashboard, FileText, PlusCircle, LogOut } from 'lucide-react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen bg-neutral-50 text-neutral-900 font-sans">
      <aside className="w-64 bg-white border-r border-neutral-200 flex flex-col">
        <div className="p-6 border-b border-neutral-200">
          <h2 className="text-xl font-bold font-serif text-charcoal tracking-tight">Admin CMS</h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-neutral-100 transition-colors">
            <LayoutDashboard size={18} />
            <span className="font-medium text-sm">Dashboard</span>
          </Link>
          <Link href="/admin/posts/new" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-neutral-100 transition-colors">
            <PlusCircle size={18} />
            <span className="font-medium text-sm">New Post</span>
          </Link>
          <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-neutral-100 transition-colors text-neutral-500 mt-4">
            <FileText size={18} />
            <span className="font-medium text-sm">View Public Site</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-neutral-200">
          <a href="/api/auth/signout" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-neutral-100 transition-colors text-red-600">
            <LogOut size={18} />
            <span className="font-medium text-sm">Sign Out</span>
          </a>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
