import { Children, isValidElement, type ReactNode } from "react";
import Image from "next/image";
import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import { Carousel, type Slide } from "./Carousel";

// Finds every image placed between <Carousel> and </Carousel>
function collectImages(node: ReactNode): Slide[] {
  return Children.toArray(node).flatMap((child) => {
    if (!isValidElement(child)) return [];
    const props = child.props as { src?: unknown; alt?: string; children?: ReactNode };
    if (typeof props.src === "string") {
      return [{ src: props.src, alt: props.alt ?? "" }];
    }
    return collectImages(props.children);
  });
}

export const mdxComponents: MDXRemoteProps["components"] = {
  Carousel: ({ children }: { children?: ReactNode }) => (
    <Carousel images={collectImages(children)} />
  ),
  h2: (props) => (
    <h2
      {...props}
      className="mt-24 mb-6 scroll-mt-28 text-3xl font-semibold tracking-tight first:mt-0"
    />
  ),
  h3: (props) => (
    <h3
      {...props}
      className="mt-12 mb-3 scroll-mt-28 text-xl font-semibold"
    />
  ),
  p: (props) => (
    <p {...props} className="mb-5 text-base leading-relaxed text-[var(--on-surface-variant)]" />
  ),
  ul: (props) => (
    <ul {...props} className="mb-6 list-disc space-y-2 pl-5 marker:text-[var(--primary)]" />
  ),
  ol: (props) => (
    <ol {...props} className="mb-6 list-decimal space-y-2 pl-5" />
  ),
  a: (props) => (
    <a {...props} className="underline underline-offset-4 hover:text-[var(--primary)]" />
  ),
  blockquote: (props) => (
    <blockquote
      {...props}
      className="my-8 border-l-2 border-[var(--primary)] pl-5 text-lg italic"
    />
  ),
  img: ({ src, alt }) => {
    if (typeof src !== "string") return null;
    return (
      <span className="my-10 block">
        <span className="relative block aspect-[16/9] overflow-hidden rounded-2xl bg-surface-alt">
          <Image
            src={src}
            alt={alt ?? ""}
            fill
            sizes="(min-width: 1024px) 768px, 100vw"
            className="object-cover"
          />
        </span>
        {alt && (
          <span className="mt-3 block text-sm text-[var(--on-surface-variant)]">
            {alt}
          </span>
        )}
      </span>
    );
  },
};