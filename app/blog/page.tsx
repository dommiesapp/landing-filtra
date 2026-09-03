import type { Metadata } from "next";

import { getAllPosts } from "@/lib/blog";
import { Container } from "@/components/ui/container";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { AsteriskMarquee } from "@/components/sections/asterisk-marquee";
import { BlogCard } from "@/components/blog/blog-card";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Calificación de leads, requisitos del mercado peruano y speed-to-lead: guías prácticas para corredores inmobiliarios que quieren cerrar más.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <>
      <SiteHeader />
      <main className="pt-20">
        <AsteriskMarquee text="Blog" />
        <Container className="pb-16 pt-10">
          <p className="max-w-2xl text-sm text-muted-foreground">
            Guías prácticas para corredores del Perú: calificación de leads,
            requisitos al día y velocidad de respuesta.
          </p>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {posts.map((post, index) => (
              <BlogCard
                key={post.slug}
                post={post}
                imageBelow={index === 1}
              />
            ))}
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
