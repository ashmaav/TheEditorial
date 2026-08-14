import prisma from "@/lib/prisma";
import Link from "next/link";
import { toggleArchive, deletePost } from "@/app/actions/post";
import { Edit2, Archive, ArchiveRestore, Trash2 } from "lucide-react";

export default async function DashboardPage() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-charcoal">Posts</h1>
          <p className="text-neutral-500 mt-1">Manage your editorial content</p>
        </div>
        <Link 
          href="/admin/posts/new"
          className="bg-terracotta hover:bg-[#b05d43] text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
        >
          Create New
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-neutral-50 text-neutral-500 text-sm border-b border-neutral-200">
              <th className="px-6 py-4 font-medium">Title</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 text-sm">
            {posts.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-neutral-500">
                  No posts found. Create your first post.
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id} className="hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-neutral-900">{post.title}</td>
                  <td className="px-6 py-4 text-neutral-600">{post.category}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${post.isArchived ? 'bg-neutral-100 text-neutral-600' : 'bg-green-100 text-green-700'}`}>
                      {post.isArchived ? "Archived" : "Published"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-neutral-600">
                    {post.createdAt.toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <Link href={`/admin/posts/edit/${post.id}`} className="inline-flex items-center justify-center w-8 h-8 rounded text-neutral-500 hover:bg-neutral-100 transition-colors" title="Edit">
                      <Edit2 size={16} />
                    </Link>
                    <form action={toggleArchive.bind(null, post.id, post.isArchived)} className="inline-block">
                      <button type="submit" className="inline-flex items-center justify-center w-8 h-8 rounded text-neutral-500 hover:bg-neutral-100 transition-colors" title={post.isArchived ? "Unarchive" : "Archive"}>
                        {post.isArchived ? <ArchiveRestore size={16} /> : <Archive size={16} />}
                      </button>
                    </form>
                    <form action={deletePost.bind(null, post.id)} className="inline-block">
                      <button type="submit" className="inline-flex items-center justify-center w-8 h-8 rounded text-red-500 hover:bg-red-50 transition-colors" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </form>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
