"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { PostMeta } from "@/lib/blog";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { ImageSlot } from "@/components/media/image-slot";

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("es-PE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Card de post: portada + bloque de texto (categoría, título, descripción,
 * fecha). La imagen ocupa la mitad de alto que el bloque de texto (ratio de
 * flex 1:2). Por defecto la imagen va arriba; con `imageBelow` va debajo.
 * Al pasar el cursor el bloque de texto se pone negro. Paleta gris/negro/blanco.
 */
export function BlogCard({
  post,
  imageBelow = false,
}: {
  post: PostMeta;
  imageBelow?: boolean;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      onClick={() => track("blog_post_click", { slug: post.slug })}
      className={cn(
        "group flex h-[28rem] w-full flex-col gap-3",
        imageBelow && "flex-col-reverse",
      )}
    >
      <ImageSlot
        src={post.cover}
        alt=""
        label="Portada del post — campo `cover` del frontmatter"
        className="min-h-0 flex-1 rounded-2xl"
        sizes="(min-width: 768px) 33vw, 100vw"
        bordered={false}
      />
      <div className="flex min-h-0 flex-[2] flex-col overflow-hidden rounded-2xl border bg-background p-6 text-foreground transition-colors duration-300 group-hover:border-transparent group-hover:bg-black group-hover:text-white">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors duration-300 group-hover:text-white/50">
          {post.category}
        </span>
        <h3 className="mt-3 text-lg font-bold leading-snug">{post.title}</h3>
        <p className="mt-2 line-clamp-4 text-sm text-muted-foreground transition-colors duration-300 group-hover:text-white/70">
          {post.description}
        </p>
        <div className="mt-auto flex items-end justify-between pt-6">
          <span className="text-xs text-muted-foreground transition-colors duration-300 group-hover:text-white/60">
            Publicado
            <br />
            {formatDate(post.date)}
          </span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-colors duration-300 group-hover:bg-white group-hover:text-black">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
