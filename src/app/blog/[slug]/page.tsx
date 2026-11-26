import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return [
    { slug: "welcome" },
    { slug: "ai-literacy-framework" },
    { slug: "digital-safety-for-seniors" },
  ];
}

const posts: Record<string, { title: string; date: string; body: string }> = {
  welcome: {
    title: "Hello, Bharat: launching Digitarth Foundation",
    date: "2026-01-01",
    body: "This is a placeholder post. Replace with your launch note.",
  },
  "ai-literacy-framework": {
    title: "An AI-literacy framework for Indian classrooms",
    date: "2026-02-10",
    body: "Placeholder. Describe your framework, age bands and competencies.",
  },
  "digital-safety-for-seniors": {
    title: "Digital safety for senior citizens: a field playbook",
    date: "2026-03-20",
    body: "Placeholder. Share your field notes and learnings.",
  },
};

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <Link href="/blog" className="text-sm text-sky-700">← Back to blog</Link>
      <h1 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">{post.title}</h1>
      <div className="mt-2 text-sm text-slate-500">{post.date}</div>
      <div className="mt-8 prose prose-slate max-w-none">
        <p>{post.body}</p>
      </div>
    </article>
  );
}
