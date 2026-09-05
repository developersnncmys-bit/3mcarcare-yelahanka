import { notFound } from "next/navigation";
import BlogDetail from "./BlogDetail";
import { blogContent, blogSlugs } from "./blogContent";

export function generateStaticParams() {
  return blogSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogContent[slug];
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: post.canonical,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = blogContent[slug];
  if (!post) notFound();
  return <BlogDetail post={post} />;
}
