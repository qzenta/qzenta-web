import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";
import NextStep from "@/components/NextStep";
import Panel from "@/components/Panel";
import PostGraphic from "@/components/PostGraphic";
import { ArrowLeft, Check } from "lucide-react";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/insights/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMeta({
    title: post.title,
    description: post.excerpt,
    path: `/insights/${post.slug}`,
    publishedTime: post.date,
  });
}

/** Turns **words** into bold text and [words](/page) into a link to a page of this site. */
function inline(text: string) {
  return text.split(/(\*\*.+?\*\*|\[[^\]]+\]\(\/[^)]*\))/g).map((part, i) => {
    const bold = /^\*\*(.+)\*\*$/.exec(part);
    if (bold) {
      return (
        <strong key={i} className="font-semibold text-onyx-950">
          {bold[1]}
        </strong>
      );
    }
    const link = /^\[([^\]]+)\]\((\/[^)]*)\)$/.exec(part);
    if (link) {
      return (
        <Link key={i} href={link[2]} className="font-semibold text-spring-900 underline underline-offset-4 hover:text-onyx-950">
          {link[1]}
        </Link>
      );
    }
    return part;
  });
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-ZA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Splits the text at its headings. Text before the first heading has no title. */
function intoParts(content: string) {
  const parts: { title: string; blocks: string[] }[] = [];
  for (const block of content.split("\n\n")) {
    if (block.startsWith("## ")) parts.push({ title: block.slice(3), blocks: [] });
    else if (parts.length) parts[parts.length - 1].blocks.push(block);
    else parts.push({ title: "", blocks: [block] });
  }
  return parts;
}

function Blocks({ blocks }: { blocks: string[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        const lines = block.split("\n");
        if (block.startsWith("- ")) {
          return (
            <ul key={i} className="space-y-2.5 rounded-xl bg-mint-200/60 p-4">
              {lines
                .filter((line) => line.startsWith("- "))
                .map((line, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-spring-900" aria-hidden="true" />
                    <span>{inline(line.slice(2))}</span>
                  </li>
                ))}
            </ul>
          );
        }
        if (/^\d+\. /.test(block)) {
          return (
            <ol key={i} className="space-y-3 rounded-xl bg-mint-200/60 p-4">
              {lines.map((line, j) => (
                <li key={j} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-onyx-900 text-xs font-bold text-spring-400"
                  >
                    {j + 1}
                  </span>
                  <span>{inline(line.replace(/^\d+\. /, ""))}</span>
                </li>
              ))}
            </ol>
          );
        }
        return <p key={i}>{inline(block)}</p>;
      })}
    </div>
  );
}

export default async function InsightPostPage(props: PageProps<"/insights/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);

  if (!post) notFound();

  const parts = intoParts(post.content);
  const at = posts.findIndex((p) => p.slug === slug);
  const next = [1, 2].map((step) => posts[(at + step) % posts.length]);

  return (
    <>
      <article>
        <header className="dark-grid bg-onyx-950 px-4 sm:px-6 lg:px-8 pt-6 sm:pt-12 pb-6 sm:pb-10">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-spring-400 transition-colors hover:text-spring-300"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All insights
            </Link>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-onyx-50">{post.title}</h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-onyx-100">{post.excerpt}</p>
            <p className="mt-3 flex flex-wrap items-center gap-x-3 text-sm text-onyx-100">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.updated && (
                <>
                  <span aria-hidden="true">&middot;</span>
                  <span>
                    Checked again <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </span>
                </>
              )}
              <span aria-hidden="true">&middot;</span>
              <span>{post.readTime}</span>
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-spring-500/40">
              <PostGraphic slug={post.slug} />
            </div>
          </div>
        </header>

        {/* Each part of the article is a panel of its own */}
        <div className="page-grid bg-mint-100 px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
          <div className="mx-auto max-w-3xl space-y-4 sm:space-y-6">
            {parts.map((part, i) =>
              part.title ? (
                <Panel key={i} as="h2" title={part.title} mark={i}>
                  <Blocks blocks={part.blocks} />
                </Panel>
              ) : (
                <div key={i} className="rounded-2xl border-l-4 border-spring-700 bg-mint-50 p-5 text-base leading-relaxed text-onyx-900 sm:p-7 sm:text-lg">
                  <Blocks blocks={part.blocks} />
                </div>
              )
            )}
          </div>
        </div>
      </article>

      {/* What to read or do next */}
      <section className="dark-grid bg-onyx-950 px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-xl sm:text-2xl font-bold text-onyx-50">Read next</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {next.map((p) => (
              <Link
                key={p.slug}
                href={`/insights/${p.slug}`}
                className="overflow-hidden rounded-2xl border border-spring-500/40 bg-mint-50 transition-colors hover:border-spring-500"
              >
                <PostGraphic slug={p.slug} decorative />
                <p className="p-5 text-base font-bold leading-snug text-onyx-950">{p.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <NextStep
        title="Questions about any of this?"
        text="Get in touch and we'll help."
        primary={{ href: "/contact", label: "Get in touch" }}
        secondary={{ href: "/tools", label: "See our free tools" }}
      />
    </>
  );
}
