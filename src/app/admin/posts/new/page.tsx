import PostForm from "../PostForm";

export default function NewPostPage() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-serif font-bold text-charcoal mb-8">Create New Post</h1>
      <PostForm />
    </div>
  );
}
