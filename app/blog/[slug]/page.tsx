import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";

import { formatDate, getAllPosts, getPostBySlug } from "@/lib/blog";
import { Container } from "@/components/ui/container";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { BlogReadTracker } from "@/components/analytics/blog-read-tracker";
import { AgendaLink } from "@/components/cta/agenda-link";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      ...(post.cover ? { images: [{ url: post.cover }] } : {}),
    },
  };
}

/* Layout de lectura limpio para el cuerpo MDX (tipografía por defecto del stack) */
const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="mt-10 text-2xl font-bold tracking-tight" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="mt-8 text-xl font-semibold tracking-tight" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="mt-5 leading-relaxed text-muted-foreground" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      className="mt-5 list-disc space-y-2 pl-6 leading-relaxed text-muted-foreground"
      {...props}
    />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      className="mt-5 list-decimal space-y-2 pl-6 leading-relaxed text-muted-foreground"
      {...props}
    />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => <li {...props} />,
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="font-medium underline underline-offset-2" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="mt-5 border-l-2 pl-4 italic text-muted-foreground"
      {...props}
    />
  ),
};

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <>
      <SiteHeader />
      <main>
        <Container className="max-w-3xl pb-12 pt-28">
          <Link
            href="/#blog"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Volver al blog
          </Link>
          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="secondary">{post.category}</Badge>
              <time
                dateTime={post.date}
                className="text-xs uppercase tracking-widest text-muted-foreground"
              >
                {formatDate(post.date)}
              </time>
            </div>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {post.description}
            </p>
          </header>
          {post.cover ? (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg border">
              <Image
                src={post.cover}
                alt=""
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                priority
                className="object-cover"
              />
            </div>
          ) : (
            <hr className="mt-8" />
          )}
          <div className="text-base">
            <MDXRemote source={post.content} components={mdxComponents} />
          </div>

          <Card className="mt-12">
            <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
              <h2 className="text-2xl font-bold tracking-tight">
                ¿Quieres que Filtra califique tus leads por ti?
              </h2>
              <p className="max-w-md text-muted-foreground">
                Agenda una demo de 20 minutos y mira cómo funciona con tus
                propios inmuebles.
              </p>
              <AgendaLink
                source="blog_post"
                variant="fill"
                className="rounded-full"
              >
                Agendar llamada (20 min)
              </AgendaLink>
            </CardContent>
          </Card>
        </Container>
      </main>
      <SiteFooter />
      <BlogReadTracker slug={post.slug} />
    </>
  );
}
