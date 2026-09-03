import type { PostMeta } from "@/lib/blog";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { AsteriskMarquee } from "@/components/sections/asterisk-marquee";
import { ArrowBoxButton } from "@/components/cta/arrow-box-button";
import { BlogCard } from "@/components/blog/blog-card";

export function BlogSection({ posts }: { posts: PostMeta[] }) {
  return (
    <section id="blog" className="scroll-mt-20 py-16 sm:py-24">
      <AsteriskMarquee text="Blog" />

      <Container className="mt-10">
        <div className="flex flex-col items-center gap-6 text-center">
          <p className="max-w-md text-sm text-muted-foreground">
            Guías prácticas para corredores del Perú: calificación de leads,
            requisitos al día y velocidad de respuesta.
          </p>
          <ArrowBoxButton href="/blog">Ver todos</ArrowBoxButton>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 90} className="flex">
              <BlogCard post={post} imageBelow={index === 1} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
