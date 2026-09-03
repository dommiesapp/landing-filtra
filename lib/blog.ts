import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type PostMeta = {
  title: string;
  description: string;
  category: string;
  date: string;
  slug: string;
  /** Ruta de la imagen de portada (p. ej. "/images/blog/mi-post.jpg"), opcional */
  cover?: string;
};

export type Post = PostMeta & { content: string };

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function parsePost(fileName: string): Post {
  const raw = fs.readFileSync(path.join(BLOG_DIR, fileName), "utf8");
  const { data, content } = matter(raw);
  const date =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date);
  return {
    title: String(data.title),
    description: String(data.description),
    category: String(data.category),
    date,
    slug: String(data.slug ?? fileName.replace(/\.mdx$/, "")),
    cover: data.cover ? String(data.cover) : undefined,
    content,
  };
}

/** Todos los posts, más recientes primero. Solo corre en el servidor (SSG). */
export function getAllPosts(): Post[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map(parsePost)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function formatDate(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString("es-PE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
