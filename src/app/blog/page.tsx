import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog — Digitarth Foundation",
  description: "Field notes, research briefs and program updates.",
};

const posts = [
  {
    slug: "welcome",
    title: "Hello, Bharat: launching Digitarth Foundation",
    date: "2026-01-01",
    excerpt:
      "Why we exist, who we serve, and how you can help build an AI-ready India.",
  },
  {
    slug: "ai-literacy-framework",
    title: "An AI-literacy framework for Indian classrooms",
    date: "2026-02-10",
    excerpt:
      "Six competencies, three age bands, and how they map to NEP 2020.",
  },
  {
    slug: "digital-safety-for-seniors",
    title: "Digital safety for senior citizens: a field playbook",
    date: "2026-03-20",
    excerpt:
      "What we learnt teaching UPI and WhatsApp safety across three districts.",
  },
];

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Blog</h1>
      <p className="mt-4 text-slate-700">
        Notes from the field, research briefs and program updates.
      </p>
      <ul className="mt-10 space-y-6">
        {posts.map((p) => (
          <li
            key={p.slug}
            className="rounded-xl border border-slate-200 p-6 hover:border-sky-300 transition"
          >
            <div className="text-xs text-slate-500">{p.date}</div>
            <h2 className="mt-1 text-xl font-semibold">
              <Link href={`/blog/${p.slug}`} className="hover:text-sky-700">
                {p.title}
              </Link>
            </h2>
            <p className="mt-2 text-slate-600 text-sm">{p.excerpt}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
