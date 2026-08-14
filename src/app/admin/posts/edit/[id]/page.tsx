import PostForm from "../../PostForm";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await prisma.post.findUnique({
    where: { id }
  });

  if (!post) {
    notFound();
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-serif font-bold text-charcoal mb-8">Edit Post</h1>
      <PostForm initialData={post} />
    </div>
  );
}
