import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function HomePage() {
  const posts = await prisma.post.findMany({
    where: { isArchived: false },
    orderBy: { createdAt: "desc" }
  });

  const featuredPost = posts[0];
  const gridPosts = posts.slice(1);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {featuredPost && (
        <section className="mb-20">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-3/5 order-2 md:order-1">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-neutral-100 text-terracotta mb-6">
                {featuredPost.category}
              </span>
              <Link href={`/blog/${featuredPost.slug}`}>
                <h1 className="text-5xl md:text-6xl font-serif font-bold leading-tight text-charcoal mb-6 hover:text-terracotta transition-colors">
                  {featuredPost.title}
                </h1>
              </Link>
              {featuredPost.subtitle && (
                <p className="text-lg text-neutral-500 mb-6 font-sans leading-relaxed">
                  {featuredPost.subtitle}
                </p>
              )}
              <div className="text-sm text-neutral-400 font-medium tracking-wide">
                {featuredPost.createdAt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </div>
            </div>
            <div className="w-full md:w-2/5 order-1 md:order-2">
              <div className="aspect-[4/5] relative rounded-lg overflow-hidden shadow-lg bg-neutral-100">
                {featuredPost.coverImage ? (
                  <img src={featuredPost.coverImage} alt={featuredPost.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-300">
                    <span className="font-serif italic">No image</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
            {gridPosts.map(post => (
              <article key={post.id} className="group">
                <Link href={`/blog/${post.slug}`} className="block overflow-hidden rounded-lg mb-4 bg-neutral-100 aspect-video relative">
                  {post.coverImage ? (
                    <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-300">
                      <span className="font-serif italic">No image</span>
                    </div>
                  )}
                </Link>
                <div className="space-y-3">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase border border-neutral-200 text-neutral-500">
                    {post.category}
                  </span>
                  <Link href={`/blog/${post.slug}`} className="block">
                    <h3 className="text-xl font-serif font-bold leading-snug text-charcoal group-hover:text-terracotta transition-colors">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-neutral-500 line-clamp-2">
                    {post.subtitle || "Read more about this article."}
                  </p>
                  <div className="text-xs text-neutral-400 font-medium">
                    {post.createdAt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
              </article>
            ))}
            {gridPosts.length === 0 && !featuredPost && (
              <div className="col-span-full py-12 text-center text-neutral-500 italic">
                No articles published yet.
              </div>
            )}
          </div>
        </div>

        <aside id="about" className="lg:col-span-4 space-y-12">
          <div className="bg-white p-6 border border-neutral-100 rounded-xl shadow-sm">
            <h4 className="font-serif font-bold text-lg mb-4 text-charcoal">About the Editor</h4>
            <div className="flex gap-4 items-start mb-4">
              <div className="w-16 h-16 rounded-full bg-neutral-200 flex-shrink-0"></div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                hello i am ashmaav, blogs for abhaya &lt;3
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
