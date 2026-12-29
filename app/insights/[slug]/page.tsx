import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";
import PostGraphic from "@/components/PostGraphic";
import { ArrowLeft } from "lucide-react";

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
        <Link key={i} href={link[2]} className="font-semibold text-spring-800 underline underline-offset-4 hover:text-onyx-950">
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

export default async function InsightPostPage(props: PageProps<"/insights/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);

  if (!post) notFound();

  const paragraphs = post.content.split("\n\n");
  const at = posts.findIndex((p) => p.slug === slug);
  const next = [1, 2].map((step) => posts[(at + step) % posts.length]);

  return (
    <>
      <article>
        <header className="page-grid border-b border-onyx-100 bg-onyx-50 px-4 sm:px-6 lg:px-8 pt-6 sm:pt-12 pb-6 sm:pb-10">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-spring-800 transition-colors hover:text-onyx-950"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All insights
            </Link>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-onyx-950">{post.title}</h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-onyx-500">{post.excerpt}</p>
            <p className="mt-3 flex flex-wrap items-center gap-x-3 text-sm text-onyx-500">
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
            <div className="mt-6 overflow-hidden rounded-2xl">
              <PostGraphic slug={post.slug} />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-3xl space-y-4 sm:space-y-5 px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {paragraphs.map((para, i) => {
            if (para.startsWith("## ")) {
              return (
                <h2 key={i} className="border-l-4 border-spring-700 pl-3 text-xl sm:text-2xl font-bold text-onyx-950 mt-8">
                  {para.replace("## ", "")}
                </h2>
              );
            }
            if (para.startsWith("- ")) {
              const items = para.split("\n").filter((l) => l.startsWith("- "));
              return (
                <ul key={i} className="space-y-2">
                  {items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-onyx-700 text-base leading-relaxed">
                      <span className="mt-2.5 shrink-0 w-1.5 h-1.5 rounded-full bg-spring-700" />
                      <span>{inline(item.slice(2))}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            if (/^\d+\. /.test(para)) {
              return (
                <ol key={i} className="list-decimal pl-5 space-y-2 text-onyx-700 text-base leading-relaxed">
                  {para.split("\n").map((item, j) => (
                    <li key={j}>{inline(item.replace(/^\d+\. /, ""))}</li>
                  ))}
                </ol>
              );
            }
            return (
              <p key={i} className="text-onyx-700 text-base leading-relaxed">
                {inline(para)}
              </p>
            );
          })}
        </div>
      </article>

      {/* What to read or do next */}
      <section className="page-grid border-t border-onyx-100 bg-onyx-50 px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-xl sm:text-2xl font-bold text-onyx-950">Read next</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {next.map((p) => (
              <Link
                key={p.slug}
                href={`/insights/${p.slug}`}
                className="overflow-hidden rounded-2xl border border-onyx-100 bg-white transition-colors hover:border-spring-700"
              >
                <PostGraphic slug={p.slug} decorative />
                <p className="p-5 text-base font-bold leading-snug text-onyx-950">{p.title}</p>
              </Link>
            ))}
          </div>
          <div className="dark-grid mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-onyx-950 p-5 sm:flex-row sm:items-center sm:p-8">
            <p className="text-base sm:text-lg font-semibold text-white">
              Questions about any of this? Get in touch and we&apos;ll help.
            </p>
            <Link
              href="/contact"
              className="w-full shrink-0 rounded-lg bg-spring-500 px-6 py-3 text-center text-sm font-semibold text-onyx-950 transition-colors hover:bg-spring-600 sm:w-auto"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
