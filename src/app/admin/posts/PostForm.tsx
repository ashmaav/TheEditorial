"use client";

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import { useState } from 'react';
import { createPost, updatePost } from '@/app/actions/post';

export default function PostForm({ initialData = null }: { initialData?: any }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
    ],
    content: initialData?.content || '',
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[300px] border border-neutral-200 rounded-lg p-4 bg-white',
      },
    },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editor) return;
    
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const content = editor.getHTML();
    const coverImage = formData.get('coverImage') as string || null;

    try {
      if (initialData?.id) {
        await updatePost(initialData.id, formData, content, coverImage);
      } else {
        await createPost(formData, content, coverImage);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-sm border border-neutral-200">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-700">Title</label>
          <input 
            type="text" 
            name="title" 
            defaultValue={initialData?.title} 
            required 
            className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-terracotta outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-700">Slug</label>
          <input 
            type="text" 
            name="slug" 
            defaultValue={initialData?.slug} 
            required 
            className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-terracotta outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-700">Subtitle</label>
          <input 
            type="text" 
            name="subtitle" 
            defaultValue={initialData?.subtitle} 
            className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-terracotta outline-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-700">Category</label>
          <input 
            type="text" 
            name="category" 
            defaultValue={initialData?.category || "General"} 
            className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-terracotta outline-none"
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-neutral-700">Cover Image URL</label>
          <input 
            type="url" 
            name="coverImage" 
            defaultValue={initialData?.coverImage} 
            className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-terracotta outline-none"
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-medium text-neutral-700">Content</label>
        <EditorContent editor={editor} />
      </div>

      <div className="flex justify-end pt-4">
        <button 
          type="submit" 
          disabled={isSubmitting}
          className="bg-charcoal hover:bg-black text-white px-6 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : "Save Post"}
        </button>
      </div>
    </form>
  );
}
