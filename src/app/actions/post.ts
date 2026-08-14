"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData, content: string, coverImage: string | null) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const subtitle = formData.get("subtitle") as string;
  const category = formData.get("category") as string;

  await prisma.post.create({
    data: {
      title,
      slug,
      subtitle,
      content,
      coverImage,
      category: category || "General",
    }
  });

  revalidatePath("/admin/dashboard");
  revalidatePath("/");
  redirect("/admin/dashboard");
}

export async function updatePost(id: string, formData: FormData, content: string, coverImage: string | null) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const subtitle = formData.get("subtitle") as string;
  const category = formData.get("category") as string;

  await prisma.post.update({
    where: { id },
    data: {
      title,
      slug,
      subtitle,
      content,
      coverImage,
      category: category || "General",
    }
  });

  revalidatePath("/admin/dashboard");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/");
  redirect("/admin/dashboard");
}

export async function toggleArchive(id: string, isArchived: boolean) {
  await prisma.post.update({
    where: { id },
    data: { isArchived: !isArchived },
  });
  
  revalidatePath("/admin/dashboard");
  revalidatePath("/");
}

export async function deletePost(id: string) {
  await prisma.post.delete({
    where: { id }
  });
  
  revalidatePath("/admin/dashboard");
  revalidatePath("/");
}
