import { Metadata } from "next";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.post.findUnique({
    where: { slug }
  });

  if (!post || post.isArchived) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.subtitle || `Read ${post.title} on Editorial Blog.`,
    openGraph: {
      title: post.title,
      description: post.subtitle || `Read ${post.title} on Editorial Blog.`,
      type: "article",
      publishedTime: post.createdAt.toISOString(),
      authors: ["Editor"],
      ...(post.coverImage && { images: [post.coverImage] })
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.subtitle || `Read ${post.title} on Editorial Blog.`,
      ...(post.coverImage && { images: [post.coverImage] })
    }
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.post.findUnique({
    where: { slug }
  });

  if (!post || post.isArchived) {
    notFound();
  }

  const wordCount = post.content.replace(/<[^>]*>?/gm, '').split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <article className="max-w-3xl mx-auto px-6 py-16">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-charcoal mb-10 transition-colors">
        <ArrowLeft size={16} />
        Back to Home
      </Link>
      
      <header className="mb-12 text-center">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-neutral-100 text-terracotta mb-6">
          {post.category}
        </span>
        <h1 className="text-4xl md:text-5xl font-serif font-bold leading-tight text-charcoal mb-6">
          {post.title}
        </h1>
        {post.subtitle && (
          <p className="text-xl text-neutral-500 mb-8 font-sans leading-relaxed">
            {post.subtitle}
          </p>
        )}
        <div className="flex items-center justify-center gap-4 text-sm text-neutral-500 font-medium">
          <span>By Editor</span>
          <span>&bull;</span>
          <span>{post.createdAt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          <span>&bull;</span>
          <span>{readingTime} min read</span>
        </div>
      </header>

      {post.coverImage && (
        <div className="aspect-[21/9] w-full rounded-xl overflow-hidden bg-neutral-100 mb-16 shadow-md">
          <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}

      <div 
        className="prose prose-lg prose-neutral max-w-none prose-headings:font-serif prose-headings:text-charcoal prose-p:text-neutral-700 prose-p:leading-relaxed prose-a:text-terracotta prose-img:rounded-xl"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
